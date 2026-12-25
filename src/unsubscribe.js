const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getUnsubscribeWebhookUrl(form) {
  if (import.meta.env?.VITE_N8N_UNSUBSCRIBE_WEBHOOK_URL) {
    return String(import.meta.env.VITE_N8N_UNSUBSCRIBE_WEBHOOK_URL).trim();
  }
  if (window.__ENV__?.VITE_N8N_UNSUBSCRIBE_WEBHOOK_URL) {
    return String(window.__ENV__.VITE_N8N_UNSUBSCRIBE_WEBHOOK_URL).trim();
  }
  return form?.action || '';
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('unsubscribe-form');
  const emailInput = document.getElementById('unsubscribe-email');
  const emailError = document.getElementById('unsubscribe-email-error');
  const status = document.getElementById('unsubscribe-status');
  const submit = document.getElementById('unsubscribe-submit');
  let isSubmitting = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const email = emailInput.value.trim();
    emailError.textContent = '';
    status.className = 'form-status';
    status.textContent = '';

    if (!EMAIL_REGEX.test(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      return;
    }

    const webhookUrl = getUnsubscribeWebhookUrl(form);
    if (!webhookUrl) {
      status.className = 'form-status info';
      status.textContent = 'The unsubscribe endpoint has not been connected yet.';
      return;
    }

    isSubmitting = true;
    submit.disabled = true;
    submit.classList.add('loading');
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          'Email Address': email,
          formMode: 'unsubscribe',
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      status.className = 'form-status success';
      status.textContent = 'Your unsubscribe request has been submitted.';
      form.reset();
    } catch {
      status.className = 'form-status error';
      status.textContent = 'Unable to submit your request right now. Please try again later.';
    } finally {
      isSubmitting = false;
      submit.disabled = false;
      submit.classList.remove('loading');
    }
  });
});
