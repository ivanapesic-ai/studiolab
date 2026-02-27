const authController = require('../controllers/auth.controller');

const express = require('express');
const router = express.Router();

router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.post('/signup', authController.signup);
router.get('/verify', authController.verify);
router.get('/send_verification', authController.sendVerification);

module.exports = router;