// Change this to your own email. The contact form opens the visitor's email app addressed to it.
const EMAIL = 'you@example.com';

const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

// Mobile menu
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});

// Highlight the nav link of the section on screen
const links = document.querySelectorAll('.nav a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent('Message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + '\n' + data.get('email'));
  window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
});
