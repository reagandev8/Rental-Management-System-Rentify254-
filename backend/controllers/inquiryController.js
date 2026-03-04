const Inquiry = require('../models/Inquiry');

// @desc    Get all inquiries for user (landlord or tenant)
// @route   GET /api/inquiries
// @access  Private
const getInquiries = async (req, res) => {
    try {
        const query = req.user.role === 'landlord'
            ? { landlordId: req.user.id }
            : { tenantId: req.user.id };

        const inquiries = await Inquiry.find(query)
            .populate('propertyId', 'title address images price')
            .populate('tenantId', 'firstName lastName email')
            .populate('landlordId', 'firstName lastName email')
            .sort({ createdAt: -1 });

        res.json(inquiries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create an inquiry
// @route   POST /api/inquiries
// @access  Private/Tenant
const createInquiry = async (req, res) => {
    try {
        const { propertyId, landlordId, message } = req.body;

        const inquiry = new Inquiry({
            propertyId,
            tenantId: req.user.id,
            landlordId,
            message
        });

        const createdInquiry = await inquiry.save();
        res.status(201).json(createdInquiry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Update inquiry status
// @route   PUT /api/inquiries/:id
// @access  Private/Landlord
const updateInquiryStatus = async (req, res) => {
    try {
        const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.json(inquiry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Delete an inquiry
// @route   DELETE /api/inquiries/:id
// @access  Private/Landlord
const deleteInquiry = async (req, res) => {
    try {
        const inquiry = await Inquiry.findById(req.params.id);

        if (!inquiry) {
            return res.status(404).json({ message: 'Inquiry not found' });
        }

        // Make sure user is the landlord
        if (inquiry.landlordId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await Inquiry.findByIdAndDelete(req.params.id);
        res.json({ message: 'Inquiry removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getInquiries, createInquiry, updateInquiryStatus, deleteInquiry };
