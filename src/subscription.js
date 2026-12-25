/**
 * SpaceChai Subscription Form Module
 * Isolated from UI presentation; ready for future n8n webhook integration.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getWebhookUrl(form) {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_N8N_WEBHOOK_URL) {
    return String(import.meta.env.VITE_N8N_WEBHOOK_URL).trim();
  }
  if (typeof window !== 'undefined' && window.__ENV__ && window.__ENV__.VITE_N8N_WEBHOOK_URL) {
    return String(window.__ENV__.VITE_N8N_WEBHOOK_URL).trim();
  }
  return form?.action || '';
}

export function validateSubscription({ fullName, email, consent }) {
  const errors = {};

  if (!fullName || !fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!email || !email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!consent) {
    errors.consent = 'Please agree to receive daily SpaceChai emails before subscribing.';
  }

  return errors;
}

export function buildSubscriptionPayload({ fullName, email, consent, source = 'Website' }) {
  return {
    'Full Name': fullName.trim(),
    'Email Address': email.trim(),
    Consent: consent ? 'Yes' : 'No',
    Source: source || 'Website',
    submittedAt: new Date().toISOString(),
    formMode: 'subscribe',
  };
}

export function initSubscriptionForm() {
  const form = document.getElementById('subscribe-form');
  if (!form) return;

  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-address');
  const consentInput = document.getElementById('consent-checkbox');
  const sourceInput = document.getElementById('source-field');
  const submitBtn = document.getElementById('submit-btn');
  const statusEl = document.getElementById('form-status');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const consentError = document.getElementById('consent-error');

  let isSubmitting = false;

  function clearErrors() {
    nameError.textContent = '';
    emailError.textContent = '';
    consentError.textContent = '';
    statusEl.textContent = '';
    statusEl.className = 'form-status';
  }

  function setLoading(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('loading', loading);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    clearErrors();

    const values = {
      fullName: nameInput.value,
      email: emailInput.value,
      consent: consentInput.checked,
      source: sourceInput.value || 'Website',
    };

    const errors = validateSubscription(values);
    if (Object.keys(errors).length > 0) {
      if (errors.fullName) nameError.textContent = errors.fullName;
      if (errors.email) emailError.textContent = errors.email;
      if (errors.consent) consentError.textContent = errors.consent;
      return;
    }

    const webhookUrl = getWebhookUrl(form);
    if (!webhookUrl) {
      statusEl.className = 'form-status info';
      statusEl.textContent =
        'Subscription endpoint is not configured yet. Set VITE_N8N_WEBHOOK_URL to connect your n8n workflow.';
      return;
    }

    const payload = buildSubscriptionPayload(values);
    setLoading(true);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      statusEl.className = 'form-status success';
      statusEl.textContent =
        "You're officially on board! 🌌 Your daily cosmic discovery is one step closer.";
      form.reset();
      sourceInput.value = 'Website';
    } catch (error) {
      statusEl.className = 'form-status error';
      statusEl.textContent =
        'Unable to complete your subscription right now. Please check your connection and try again.';
    } finally {
      setLoading(false);
    }
  });
}
