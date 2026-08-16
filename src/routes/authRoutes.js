const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

// Endpoint Publik
router.post('/register', authController.register);
router.post('/login', authController.login);

// Endpoint Terproteksi (Membutuhkan Bearer Token)
router.get('/me', verifyToken, authController.getMe);

module.exports = router;