// Continue and the sign-in buttons all lead to Home, with a short flare first
const HOME = '/';
document.getElementById('login-form').addEventListener('submit', e => {
  e.preventDefault();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return location.assign(HOME + location.search);
  if (typeof ignite === 'function') ignite();
  setTimeout(() => location.assign(HOME + location.search), 380);
});
