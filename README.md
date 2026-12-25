# SpaceChai

**A Little Space. A Lot of Wonder.**

SpaceChai is a free daily NASA Astronomy Picture of the Day (APOD) newsletter. Subscribers receive one cosmic discovery, with imagery and a short explanation, in their inbox.

<p align="center">
  <img src="https://images-assets.nasa.gov/image/PIA23645/PIA23645~medium.jpg" alt="NASA's Cosmic Cliffs in the Carina Nebula, featured on the SpaceChai landing page" width="100%" />
</p>
<p align="center"><em>A featured cosmic discovery from the SpaceChai landing page · NASA APOD preview</em></p>

## Site features

- Responsive landing page with a sample NASA APOD discovery.
- Subscription form with name, email, and required consent.
- Unsubscribe form at `unsubscribe.html`. The page is intentionally not linked from the public site and includes `noindex` metadata. Anyone with its URL can still open it.
- n8n webhook requests sent as JSON from browser-side JavaScript.

## Forms and webhooks

The subscription and unsubscribe forms use separate n8n endpoints. The current URLs are n8n **test** webhook URLs; replace them with production webhook URLs when the workflows are ready.

| Form | Default endpoint | Payload |
| --- | --- | --- |
| Subscribe | `https://divyansh123.app.n8n.cloud/webhook-test/b75ec84c-2940-4e4f-92ad-feb1924d4a5a` | `Full Name`, `Email Address`, `Consent` (`Yes`/`No`), `Source`, `submittedAt`, `formMode` (`subscribe`) |
| Unsubscribe | `https://divyansh123.app.n8n.cloud/webhook-test/1d78b04f-315d-425b-9a39-8b21bd6e79d5` | `Email Address`, `submittedAt`, `formMode` (`unsubscribe`) |

Example subscription payload:

```json
{
  "Full Name": "Subscriber Name",
  "Email Address": "subscriber@example.com",
  "Consent": "Yes",
  "Source": "Website",
  "submittedAt": "2026-12-25T14:00:00.000Z",
  "formMode": "subscribe"
}
```

Example unsubscribe payload:

```json
{
  "Email Address": "subscriber@example.com",
  "submittedAt": "2026-12-25T14:00:00.000Z",
  "formMode": "unsubscribe"
}
```

Each form's HTML `action` is its default endpoint. The matching `VITE_N8N_*_WEBHOOK_URL` value or `window.__ENV__` setting can override that default. `.env.example` lists the current URLs; a plain static host does not load `.env` by itself, so configure these values through the build or host setup if those overrides are needed.

`spacechai-n8n-workflow.json` is the n8n workflow export for subscription, unsubscribe, and the scheduled newsletter. It is exported inactive and has no pinned execution samples. After importing it, select your Google Sheets and Gmail credentials in n8n, check the sheet columns and schedule, and activate the workflow when ready.

The browser reports success only when the webhook responds with a successful HTTP status. Make sure the n8n workflow is active and allows requests from the website origin. The current `/webhook-test/` endpoints may require the corresponding workflow to be listening in test mode.

## Project structure

- `index.html` — public landing page and subscription form.
- `unsubscribe.html` — unlinked unsubscribe page.
- `styles.css` — responsive visual styles.
- `src/main.js` — landing page navigation and initialization.
- `src/subscription.js` — subscription validation, payload, and webhook request.
- `src/unsubscribe.js` — unsubscribe validation, payload, and webhook request.
- `spacechai-n8n-workflow.json` — n8n workflow export.
- `.env.example` — optional webhook URL overrides.

## Attribution

Astronomy imagery and information are sourced from NASA's Astronomy Picture of the Day. SpaceChai is an independent project and is not affiliated with or endorsed by NASA.
