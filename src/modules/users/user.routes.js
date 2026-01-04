const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const {auth} = require('../../middlewares/auth.middleware');
const allowedRoles = require('../../middlewares/role.middleware');

router.post('/', allowedRoles("admin", "owner"), auth ,userController.createUser);
router.get('/', allowedRoles("admin", "owner"), auth ,userController.listUsers);

module.exports = router;
