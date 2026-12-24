# SpaceChai ☕🚀

**A Little Space. A Lot of Wonder.**

SpaceChai is a free daily NASA Astronomy Picture of the Day (APOD) email newsletter. Think of it as a daily chai break—instead of scrolling through the news, subscribers receive one extraordinary discovery from the universe, complete with space imagery and scientific explanations, delivered straight to their inbox.

---

## What SpaceChai Offers

- **Daily Discovery**: A fresh astronomy discovery delivered to your inbox every day.
- **NASA Imagery**: Curated cosmic photography from NASA's Astronomy Picture of the Day (APOD) collection.
- **Learn Something New**: Accessible explanations of the science and stories behind nebulae, galaxies, and celestial phenomena.
- **Completely Free**: Zero subscription fees—just pure cosmic curiosity.

---

## How It Works

1. **STEP 01 — Subscribe**: Enter your full name and email address, and confirm your consent to receive daily dispatches.
2. **STEP 02 — We Discover**: Each day, NASA's Astronomy Picture of the Day surfaces a new cosmic phenomenon.
3. **STEP 03 — Delivered to You**: SpaceChai delivers the imagery, title, and explanation directly to your inbox.

---

## Frontend Architecture

The frontend is built with clean, modular, zero-dependency HTML, CSS, and ES Modules:

- `index.html` — Single-page landing experience (Navbar, Hero, How It Works, Today's Cosmic Discovery, Subscription Form, About SpaceChai, Why SpaceChai, and Footer).
- `styles.css` — Dark-mode cosmic design system (`#0b0c17`, `Barlow Condensed`, `Space Grotesk`, `Inter`) with responsive mobile support.
- `src/subscription.js` — Isolated subscription form validation, duplicate-submit protection, and n8n webhook integration.
- `src/main.js` — Mobile navigation, smooth scrolling, and UI initialization.
- `.env.example` — Environment variable template for `VITE_N8N_WEBHOOK_URL`.

---

## Webhook Integration (n8n)

The subscription form is designed to connect to an external **n8n** workflow without coupling backend logic to the frontend:

1. Copy `.env.example` to `.env` (or set the environment variable in your hosting provider):
   ```env
   VITE_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/spacechai-subscribe
   ```
2. On submission, the frontend sends a `POST` request with JSON payload:
   ```json
   {
     "Full Name": "Subscriber Name",
     "Email Address": "subscriber@example.com",
     "Consent": true,
     "Source": "Website",
     "submittedAt": "2026-12-24T14:00:00.000Z",
     "formMode": "subscribe"
   }
   ```
3. If `VITE_N8N_WEBHOOK_URL` is not configured, the form safely displays a configuration notice instead of falsely reporting success.

---

## Attribution

Astronomy imagery and information are sourced from NASA's Astronomy Picture of the Day. SpaceChai is an independent project and is not affiliated with or endorsed by NASA.
