(() => {
  const toc = document.querySelector('.legal-index');
  const nav = toc.querySelector('nav');
  const compact = matchMedia('(max-width: 930px)');
  const headings = [...document.querySelectorAll('.legal-copy h2')];
  const links = headings.map((heading, index) => {
    heading.id ||= 'section-' + (index + 1);
    heading.tabIndex = -1;
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent;
    nav.append(link);
    return link;
  });

  toc.open = !compact.matches;
  toc.hidden = false;
  compact.addEventListener('change', () => { toc.open = !compact.matches; });
  nav.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) toc.open = false;
  });
  toc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toc.open) {
      toc.open = false;
      toc.querySelector('summary').focus();
    }
  });

  // The section IDs are generated from the original document at load time.
  const destination = headings.find(heading => '#' + heading.id === location.hash);
  if (destination) destination.scrollIntoView();

  function highlight() {
    const current = links.find(link => link.hash === location.hash);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', highlight);
  highlight();
})();
