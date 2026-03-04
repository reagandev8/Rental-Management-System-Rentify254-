const express = require('express');
const router = express.Router();
const { getProperties, getAllProperties, createProperty, updateProperty, deleteProperty } = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(protect, authorize('landlord'), getProperties)
    .post(protect, authorize('landlord'), createProperty);

router.get('/all', protect, getAllProperties);

router.route('/:id')
    .put(protect, authorize('landlord'), updateProperty)
    .delete(protect, authorize('landlord'), deleteProperty);

router.route('/upload').post(protect, authorize('landlord'), upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Please upload an image' });
    }
    res.json({ imageUrl: `http://localhost:5001/uploads/${req.file.filename}` });
});

module.exports = router;
