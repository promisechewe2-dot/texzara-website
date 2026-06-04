# Texzara Deployment Guide

This guide explains how to deploy the Texzara website to Render, configure SendGrid email delivery, connect a custom domain, and activate production email.

## 1. Prepare the project locally

1. Open the project folder in your terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the example environment file:

   ```bash
   copy .env.example .env
   ```

4. Update `.env` with your values.

## 2. Configure SendGrid

1. Sign up for a free SendGrid account at https://sendgrid.com.
2. Create an API key with `Full Access` or `Restricted Access` for `Mail Send`.
3. Add the API key to your `.env` file:

   ```env
   SENDGRID_API_KEY=your_sendgrid_api_key_here
   SENDGRID_FROM_EMAIL=no-reply@yourdomain.com
   BUSINESS_EMAIL=info@yourdomain.com
   ```

4. In SendGrid, verify the sender identity for `SENDGRID_FROM_EMAIL`.
5. Configure SPF and DKIM records in your domain DNS using SendGrid's instructions.

## 3. Render deployment

1. Create a Render account at https://render.com.
2. Create a new Web Service.
3. Connect your GitHub repository or use the local repo.
4. Set the root directory to your project folder.
5. Use the following build and start commands:

   - Build command: `npm install`
   - Start command: `npm start`

6. Add the required environment variables on Render:

   - `NODE_ENV=production`
   - `PORT=3000`
   - `BUSINESS_EMAIL`
   - `SITE_EMAIL`
   - `SENDGRID_FROM_EMAIL`
   - `SENDGRID_API_KEY`
   - `WHATSAPP_NUMBER`
   - `SOCIAL_FACEBOOK`
   - `SOCIAL_INSTAGRAM`
   - `SOCIAL_LINKEDIN`

7. Deploy the service.

## 4. Connect a custom domain

1. In Render, open your service settings.
2. Click `Add Custom Domain`.
3. Enter your domain name (for example, `texzara.ai`).
4. Follow Render's DNS instructions.
5. Add or update DNS records at your domain provider.
6. Wait for Render to verify the domain.

## 5. Activate production email delivery

1. Confirm `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`, and `BUSINESS_EMAIL` are set on Render.
2. Confirm the email sender identity or domain is verified in SendGrid.
3. The app uses SendGrid automatically for all contact form submissions.
4. If email delivery fails, errors are logged to Render service logs.

## 6. Connect Google Analytics later

1. Open `index.html`.
2. Add the Google Analytics script tag inside the `<head>` section.
3. Replace the placeholder comment or insert your tracking code.

## 7. Verify the deployment

1. Visit the Render web service URL.
2. Submit the contact form.
3. Confirm you receive the confirmation email.
4. Confirm your business email receives the inquiry notification.

## 8. Future admin expansion

The backend is now organized into modular components:

- `routes/apiRoutes.js`
- `controllers/contactController.js`
- `services/emailService.js`
- `services/submissionService.js`
- `config/appConfig.js`
- `utils/formValidators.js`

This structure makes it easier to add features like dashboards, subscriptions, monthly billing, customer accounts, and service management later.
