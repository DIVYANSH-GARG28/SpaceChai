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

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSubscriptionForm();
});
