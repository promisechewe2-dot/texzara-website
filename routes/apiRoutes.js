const express = require('express');
const rateLimit = require('express-rate-limit');
const contactController = require('../controllers/contactController');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 6,
  message: {
    status: 'error',
    message: 'Too many requests from this IP. Please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/contact', contactLimiter, contactController.submitInquiry);
router.get('/config', contactController.getSiteConfig);
router.get('/api/status', contactController.getStatus);

module.exports = router;
