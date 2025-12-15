const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('..controllersauth.controller');
const { authenticate } = require('..middlewareauth');

 Login
router.post('login',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  authController.login
);

 Get current user profile
router.get('me', authenticate, authController.getProfile);

 Change password
router.post('change-password',
  authenticate,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min 6 }).withMessage('New password must be at least 6 characters')
  ],
  authController.changePassword
);

 Logout (optional - mainly for clearing client-side token)
router.post('logout', authenticate, authController.logout);

module.exports = router;