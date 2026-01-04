const express = require('express');
const router = express.Router();

const tenantRoutes = require('./modules/tenants/tenant.routes');
const userRoutes = require('./modules/users/user.routes');
const authRoutes = require('./modules/auth/auth.routes');

router.use('/tenants', tenantRoutes);
router.use('/users', userRoutes);
router.use('/auth', authRoutes);
module.exports = router;
