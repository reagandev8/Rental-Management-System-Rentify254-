const express = require('express');
const router = express.Router();
const { getTenants, getAllTenants } = require('../controllers/tenantController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(protect, authorize('landlord'), getTenants);

router.route('/all')
    .get(protect, authorize('landlord'), getAllTenants);

module.exports = router;
