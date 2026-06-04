const submissionService = require('../services/submissionService');
const emailService = require('../services/emailService');
const config = require('../config/appConfig');
const { validateContactPayload } = require('../utils/formValidators');

async function submitInquiry(req, res) {
  const { botField } = req.body;
  if (botField && String(botField).trim().length > 0) {
    return res.status(400).json({ status: 'error', message: 'Spam detected.' });
  }

  const validation = validateContactPayload(req.body);
  if (!validation.isValid) {
    return res.status(400).json({ status: 'error', message: validation.message });
  }

  const submission = {
    id: Date.now(),
    ...validation.data,
    createdAt: new Date().toISOString(),
    sourceIp: req.ip,
  };

  try {
    submissionService.saveSubmission(submission);
  } catch (error) {
    console.error('Failed to save submission:', error);
    return res.status(500).json({ status: 'error', message: 'Unable to store your request at this time.' });
  }

  if (!emailService.isConfigured()) {
    console.error('SendGrid is not configured. Email notification could not be sent.');
    return res.status(500).json({ status: 'error', message: 'Email service is not configured.' });
  }

  try {
    await emailService.sendBusinessNotification(submission);
    await emailService.sendCustomerConfirmation(submission);
    return res.json({ status: 'success', message: 'Thank you! We have received your message and will contact you shortly.' });
  } catch (error) {
    console.error('Email delivery failed:', error);
    return res.status(500).json({ status: 'error', message: 'Unable to send your request right now. Please try again later.' });
  }
}

function getSiteConfig(req, res) {
  res.json({
    social: config.socialLinks,
    whatsapp: `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappText)}`,
  });
}

function getStatus(req, res) {
  return res.json({ status: 'ok', timestamp: Date.now() });
}

module.exports = {
  submitInquiry,
  getSiteConfig,
  getStatus,
};
