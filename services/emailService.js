const sgMail = require('@sendgrid/mail');
const config = require('../config/appConfig');

const sendGridApiKey = process.env.SENDGRID_API_KEY;
const isConfigured = Boolean(sendGridApiKey && config.sendGridFromEmail && config.businessEmail);
if (sendGridApiKey) {
  sgMail.setApiKey(sendGridApiKey);
}

function formatMessageText(submission) {
  return `New ${submission.requestType.toLowerCase()} received from ${submission.fullName}.

Name: ${submission.fullName}
Email: ${submission.email}
Phone: ${submission.phone}
Business: ${submission.businessName}
Request type: ${submission.requestType}

Message:
${submission.message}

Submitted at: ${submission.createdAt}
Source IP: ${submission.sourceIp}`;
}

function formatMessageHtml(submission) {
  return `<p>You have received a new <strong>${submission.requestType}</strong> from the Texzara website.</p>
  <p><strong>Name:</strong> ${submission.fullName}<br />
  <strong>Email:</strong> ${submission.email}<br />
  <strong>Phone:</strong> ${submission.phone}<br />
  <strong>Business:</strong> ${submission.businessName}<br />
  <strong>Request type:</strong> ${submission.requestType}</p>
  <p><strong>Message:</strong><br />${submission.message}</p>
  <p><small>Submitted at: ${submission.createdAt}<br />Source IP: ${submission.sourceIp}</small></p>`;
}

function buildBusinessNotification(submission) {
  return {
    from: config.sendGridFromEmail,
    to: config.businessEmail,
    replyTo: submission.email,
    subject: `${submission.requestType} from ${submission.fullName}`,
    text: formatMessageText(submission),
    html: formatMessageHtml(submission),
  };
}

function buildCustomerConfirmation(submission) {
  return {
    from: config.sendGridFromEmail,
    to: submission.email,
    subject: 'Texzara has received your inquiry',
    text: `Hello ${submission.fullName},\n\nThank you for contacting Texzara AI Automation Agency. We have received your inquiry and will follow up soon.\n\nBest regards,\nTexzara Team`,
    html: `<p>Hello ${submission.fullName},</p>
      <p>Thank you for contacting Texzara AI Automation Agency. We have received your inquiry and will follow up soon.</p>
      <p>Best regards,<br />Texzara Team</p>`,
  };
}

async function sendEmail(message) {
  if (!isConfigured) {
    const error = new Error('SendGrid is not configured. Set SENDGRID_API_KEY, SENDGRID_FROM_EMAIL, and BUSINESS_EMAIL.');
    console.error(error.message);
    throw error;
  }

  try {
    await sgMail.send(message);
  } catch (error) {
    console.error('SendGrid delivery error:', error);
    if (error.response && error.response.body) {
      console.error('SendGrid response body:', error.response.body);
    }
    throw error;
  }
}

async function sendBusinessNotification(submission) {
  return sendEmail(buildBusinessNotification(submission));
}

async function sendCustomerConfirmation(submission) {
  return sendEmail(buildCustomerConfirmation(submission));
}

module.exports = {
  isConfigured: () => isConfigured,
  sendBusinessNotification,
  sendCustomerConfirmation,
};
