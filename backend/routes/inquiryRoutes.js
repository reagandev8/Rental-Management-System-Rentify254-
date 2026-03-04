const express = require('express');
const router = express.Router();
const { getInquiries, createInquiry, updateInquiryStatus, deleteInquiry } = require('../controllers/inquiryController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(protect, authorize('landlord', 'tenant'), getInquiries)
    .post(protect, authorize('tenant'), createInquiry);

router.route('/:id')
    .put(protect, authorize('landlord'), updateInquiryStatus)
    .delete(protect, authorize('landlord'), deleteInquiry);

module.exports = router;
