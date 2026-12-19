(() => {
  const header = document.querySelector('.in-header');
  const menu = header.querySelector('.in-menu');
  const nav = header.querySelector('#primary-nav');
  const mobile = matchMedia('(max-width: 930px)');

  function setOpen(open) {
    nav.classList.toggle('in-open', open);
    menu.setAttribute('aria-expanded', String(open));
    if (open) nav.querySelector('a').focus();
  }

  menu.addEventListener('click', () => setOpen(!nav.classList.contains('in-open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('in-open')) {
      setOpen(false);
      menu.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false));

})();
