# Texzara Website

A polished Texzara landing page with a modular Node.js backend ready for production deployment.

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   copy .env.example .env
   ```

3. Update `.env` with your SendGrid and business values.

4. Start locally:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000`

## Environment variables

The app loads secrets from environment variables only. Do not hardcode credentials.

Required values:

- `BUSINESS_EMAIL`
- `SITE_EMAIL`
- `SENDGRID_FROM_EMAIL`
- `SENDGRID_API_KEY`
- `WHATSAPP_NUMBER`
- `SOCIAL_FACEBOOK`
- `SOCIAL_INSTAGRAM`
- `SOCIAL_LINKEDIN`

Optional values:

- `NODE_ENV=production`
- `PORT=3000`

## SendGrid email delivery

The contact form now uses SendGrid to:

- notify Texzara of new inquiries
- send automatic confirmation emails to visitors
- log delivery failures to server logs

If SendGrid is not configured, the form returns a clear error and the submission is still stored.

## Render deployment

This project is compatible with Render hosting.

- Build command: `npm install`
- Start command: `npm start`
- Set your environment variables in the Render service dashboard
- The app serves `index.html` and API routes from the same Node service

For a full deployment walkthrough, see `DEPLOYMENT.md`.

## Project structure for future admin expansion

- `server.js` — app entry point
- `routes/apiRoutes.js` — HTTP route declarations
- `controllers/contactController.js` — submission and response logic
- `services/emailService.js` — SendGrid email delivery logic
- `services/submissionService.js` — persistent inquiry storage
- `config/appConfig.js` — environment-driven site configuration
- `utils/formValidators.js` — contact form validation

## API routes

- `POST /contact` — receives contact / consultation submissions
- `GET /config` — returns site social and WhatsApp configuration
- `GET /api/status` — health check response

## Notes

- `submissions.json` stores inquiry history locally and is ignored by Git.
- Google Analytics can be added later in the `<head>` of `index.html`.
- This structure supports adding dashboards, subscriptions, billing, and customer accounts in the future.
