const Property = require('../models/Property');

// @desc    Get all properties for landlord
// @route   GET /api/properties
// @access  Private/Landlord
const getProperties = async (req, res) => {
    try {
        const properties = await Property.find({ landlordId: req.user.id });
        res.json(properties);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Get all properties for showcase (Public or Tenant)
// @route   GET /api/properties/all
// @access  Public or Private/Tenant
const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find({
            $or: [
                { status: 'Vacant' },
                { availableRooms: { $gt: 0 } }
            ]
        });
        res.json(properties);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Create new property
// @route   POST /api/properties
// @access  Private/Landlord
const createProperty = async (req, res) => {
    try {
        const { title, description, address, price, type, status, amenities, images, totalRooms } = req.body;

        const property = new Property({
            landlordId: req.user.id,
            title,
            description,
            address,
            price,
            type,
            status,
            amenities,
            images,
            totalRooms: totalRooms || 1,
            availableRooms: totalRooms || 1
        });

        const createdProperty = await property.save();
        res.status(201).json(createdProperty);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Update a property
// @route   PUT /api/properties/:id
// @access  Private/Landlord
const updateProperty = async (req, res) => {
    try {
        const { title, description, address, price, type, status, amenities, images, totalRooms, availableRooms } = req.body;

        let property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        // Make sure user owns property
        if (property.landlordId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        property = await Property.findByIdAndUpdate(
            req.params.id,
            { title, description, address, price, type, status, amenities, images, totalRooms, availableRooms },
            { new: true, runValidators: true }
        );

        res.json(property);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Delete a property
// @route   DELETE /api/properties/:id
// @access  Private/Landlord
const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        // Make sure user owns property
        if (property.landlordId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await Property.findByIdAndDelete(req.params.id);

        res.json({ message: 'Property removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getProperties, getAllProperties, createProperty, updateProperty, deleteProperty };
