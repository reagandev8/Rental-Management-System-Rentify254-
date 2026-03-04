const express = require('express');
const router = express.Router();
const { getLeases, createLease, terminateLease } = require('../controllers/leaseController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(protect, getLeases)
    .post(protect, authorize('landlord'), createLease);

router.route('/:id/terminate')
    .put(protect, authorize('landlord'), terminateLease);

module.exports = router;
