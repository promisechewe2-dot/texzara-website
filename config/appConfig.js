const businessEmail = process.env.BUSINESS_EMAIL || 'info@texzara.com';
const siteEmail = process.env.SITE_EMAIL || `no-reply@${businessEmail.split('@')[1] || 'texzara.com'}`;
const sendGridFromEmail = process.env.SENDGRID_FROM_EMAIL || siteEmail;

const socialLinks = {
  facebook: process.env.SOCIAL_FACEBOOK || '',
  instagram: process.env.SOCIAL_INSTAGRAM || '',
  linkedin: process.env.SOCIAL_LINKEDIN || '',
};

const whatsappNumber = process.env.WHATSAPP_NUMBER || '260774334254';
const whatsappText = process.env.WHATSAPP_TEXT || 'Hello Texzara, I would like to learn more about your AI solutions.';

module.exports = {
  businessEmail,
  siteEmail,
  sendGridFromEmail,
  socialLinks,
  whatsappNumber,
  whatsappText,
  nodeEnv: process.env.NODE_ENV || 'production',
};
