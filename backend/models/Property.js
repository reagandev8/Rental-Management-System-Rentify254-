const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    landlordId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String },
    address: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['Rental', 'Sale'], required: true },
    totalRooms: { type: Number, default: 1 },
    availableRooms: { type: Number, default: 1 },
    status: { type: String, enum: ['Vacant', 'Occupied', 'Sold', 'Listed'], default: 'Vacant' },
    amenities: [{ type: String }],
    images: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);
