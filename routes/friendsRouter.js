const express = require('express');
const router = express.Router();
const friendsController = require('../controllers/friendsController');
const authMiddleware = require('../middleware/authMiddleware');

// POST /friends/register
router.post('/register', friendsController.register);

// POST /friends/login
router.post('/login', friendsController.login);

// PUT /friends/edit-profile (requires authentication)
router.put('/edit-profile', authMiddleware, friendsController.editProfile);

// GET /friends/view-profile (requires authentication)
router.get('/view-profile', authMiddleware, friendsController.viewProfile);

module.exports = router;

