const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Visszahívási kérés – ${data.get('name')}`);
  const body = encodeURIComponent(`Név: ${data.get('name')}\nTelefon: ${data.get('phone')}\nE-mail: ${data.get('email')}\nTéma: ${data.get('topic')}\n\nÜzenet:\n${data.get('message') || '–'}`);
  document.querySelector('.form-status').textContent = 'Megnyitjuk az e-mail alkalmazását…';
  window.location.href = `mailto:smona72@gmail.com?subject=${subject}&body=${body}`;
});
