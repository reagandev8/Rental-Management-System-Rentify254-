const User = require('../models/User');
const Lease = require('../models/Lease');

// @desc    Get all tenants for a landlord
// @route   GET /api/tenants
// @access  Private/Landlord
const getTenants = async (req, res) => {
    try {
        // A landlord's tenants are users who have an active lease with the landlord
        const leases = await Lease.find({ landlordId: req.user.id, isActive: true }).populate('tenantId', 'firstName lastName email createdAt').populate('propertyId', 'title address');

        // Extract unique tenants
        const tenantsMap = new Map();
        leases.forEach(lease => {
            if (lease.tenantId && !tenantsMap.has(lease.tenantId._id.toString())) {
                tenantsMap.set(lease.tenantId._id.toString(), {
                    ...lease.tenantId._doc,
                    leaseId: lease._id,
                    propertyId: lease.propertyId,
                    leaseStart: lease.startDate,
                    leaseEnd: lease.endDate
                });
            }
        });

        res.json(Array.from(tenantsMap.values()));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get all registered tenants (even those without leases)
// @route   GET /api/tenants/all
// @access  Private/Landlord
const getAllTenants = async (req, res) => {
    try {
        const tenants = await User.find({ role: 'tenant' }).select('firstName lastName email createdAt');
        res.json(tenants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getTenants, getAllTenants };
