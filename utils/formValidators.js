const validator = require('validator');

function sanitizeText(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return validator.escape(validator.trim(value));
}

function normalizeEmail(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return validator.normalizeEmail(value, { gmail_remove_dots: false }) || '';
}

function validateContactPayload(payload) {
  const fullName = sanitizeText(payload.fullName || '');
  const email = normalizeEmail(payload.email || '');
  const businessName = sanitizeText(payload.businessName || '');
  const phone = validator.trim(String(payload.phone || ''));
  const message = sanitizeText(payload.message || '');
  const requestType = payload.requestType === 'consultation' ? 'Consultation Request' : 'Inquiry';

  if (!fullName || !validator.isLength(fullName, { min: 2, max: 100 })) {
    return { isValid: false, message: 'Please provide your full name.' };
  }

  if (!email || !validator.isEmail(email)) {
    return { isValid: false, message: 'Please provide a valid email address.' };
  }

  if (!businessName || !validator.isLength(businessName, { min: 2, max: 100 })) {
    return { isValid: false, message: 'Please provide your business name.' };
  }

  const phonePattern = /^\+?[0-9][0-9\s\-()]{6,}[0-9]$/;
  if (!phone || !phonePattern.test(phone)) {
    return { isValid: false, message: 'Please provide a valid phone number.' };
  }

  if (!message || !validator.isLength(message, { min: 10, max: 2000 })) {
    return { isValid: false, message: 'Please provide a detailed message.' };
  }

  return {
    isValid: true,
    data: {
      fullName,
      email,
      businessName,
      phone,
      message,
      requestType,
    },
  };
}

module.exports = {
  validateContactPayload,
};
