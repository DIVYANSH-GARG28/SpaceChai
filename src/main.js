import { initSubscriptionForm } from './subscription.js';

function initNavigation() {
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('mobile-nav');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

function initUnsubscribePlaceholder() {
  const unsubLink = document.getElementById('unsubscribe-placeholder');
  const statusEl = document.getElementById('form-status');
  if (!unsubLink || !statusEl) return;

  unsubLink.addEventListener('click', () => {
    statusEl.className = 'form-status info';
    statusEl.textContent =
      'Unsubscribe management will be handled via the upcoming n8n email workflow.';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSubscriptionForm();
  initUnsubscribePlaceholder();
});
