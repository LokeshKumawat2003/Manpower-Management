const express = require('express');
const {
  currentUser,
  forgotPassword,
  resetPasswordWithToken,
  signIn,
  signOut,
  signUp,
  signUpAdmin,
} = require('../controllers/authController');
const { requireAuth, requireRole } = require('../middleware/auth');
const { forgotPasswordLimiters, loginLimiters, resetPasswordLimiters, signupLimiters } = require('../middleware/rateLimit');
const { httpError } = require('../utils/httpError');
const mongoose = require('mongoose');

const router = express.Router();

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return next(httpError(503, 'The database is not available.'));
  }
  return next();
}

router.post('/login', ...loginLimiters, requireDatabase, signIn);
router.post('/signup', ...signupLimiters, requireDatabase, signUpAdmin);
// Admin-created accounts can also include another administrator.
router.post('/register', requireAuth, requireRole('admin'), requireDatabase, signUp);
router.post('/logout', signOut);
router.post('/forgot-password', ...forgotPasswordLimiters, requireDatabase, forgotPassword);
router.post('/reset-password', ...resetPasswordLimiters, requireDatabase, resetPasswordWithToken);
router.get('/me', requireAuth, currentUser);

module.exports = router;