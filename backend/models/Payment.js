const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    leaseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lease', required: true },
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    landlordId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ['Paid', 'Pending', 'Failed'], default: 'Paid' },
    method: { type: String, enum: ['Cash', 'Bank Transfer', 'Card', 'Mobile Money'], required: true },
    reference: { type: String }
});

module.exports = mongoose.model('Payment', paymentSchema);
