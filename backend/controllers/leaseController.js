const Lease = require('../models/Lease');
const Property = require('../models/Property');

// @desc    Get all leases for logged in user (Landlord or Tenant)
// @route   GET /api/leases
// @access  Private
const getLeases = async (req, res) => {
    try {
        const query = req.user.role === 'landlord'
            ? { landlordId: req.user.id }
            : { tenantId: req.user.id };

        const leases = await Lease.find(query).populate('propertyId').populate('tenantId', 'firstName lastName email').populate('landlordId', 'firstName lastName email');
        res.json(leases);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create new lease
// @route   POST /api/leases
// @access  Private/Landlord
const createLease = async (req, res) => {
    try {
        const { propertyId, tenantId, startDate, endDate, rentAmount, depositAmount, paymentFrequency } = req.body;

        const lease = new Lease({
            propertyId,
            landlordId: req.user.id,
            tenantId,
            startDate,
            endDate,
            rentAmount,
            depositAmount,
            paymentFrequency
        });

        const createdLease = await lease.save();

        // Update property status and available rooms
        const property = await Property.findById(propertyId);
        if (property) {
            const newAvailableRooms = Math.max(0, property.availableRooms - 1);
            const newStatus = newAvailableRooms === 0 ? 'Occupied' : 'Listed';
            await Property.findByIdAndUpdate(propertyId, {
                availableRooms: newAvailableRooms,
                status: newStatus
            });
        }

        res.status(201).json(createdLease);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Terminate a lease (Remove tenant)
// @route   PUT /api/leases/:id/terminate
// @access  Private/Landlord
const terminateLease = async (req, res) => {
    try {
        const lease = await Lease.findById(req.params.id);

        if (!lease) {
            return res.status(404).json({ message: 'Lease not found' });
        }

        // Make sure user is the landlord
        if (lease.landlordId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        lease.isActive = false;
        await lease.save();

        // Update property rooms
        const property = await Property.findById(lease.propertyId);
        if (property) {
            const newAvailableRooms = Math.min(property.totalRooms, property.availableRooms + 1);
            const newStatus = newAvailableRooms === property.totalRooms ? 'Vacant' : 'Listed';
            await Property.findByIdAndUpdate(lease.propertyId, {
                availableRooms: newAvailableRooms,
                status: newStatus
            });
        }

        res.json({ message: 'Lease terminated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getLeases, createLease, terminateLease };
