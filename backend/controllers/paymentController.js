const Payment = require('../models/Payment');

// @desc    Get all payments for user
// @route   GET /api/payments
// @access  Private
const getPayments = async (req, res) => {
    try {
        const query = req.user.role === 'landlord'
            ? { landlordId: req.user.id }
            : { tenantId: req.user.id };

        const payments = await Payment.find(query).populate('leaseId').populate('tenantId', 'firstName lastName');
        res.json(payments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private/Tenant
const createPayment = async (req, res) => {
    try {
        const { leaseId, landlordId, amount, method, reference } = req.body;

        const payment = new Payment({
            leaseId,
            tenantId: req.user.id,
            landlordId,
            amount,
            method,
            reference
        });

        const createdPayment = await payment.save();
        res.status(201).json(createdPayment);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getPayments, createPayment };
