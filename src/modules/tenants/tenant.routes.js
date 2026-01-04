const express = require('express');
const router = express.Router();
const tenantController = require('./tenant.controller');

router.post('/', tenantController.createTenant);
router.get('/tenant', tenantController.findTenantBySlug);

module.exports = router;