(() => {
  const page = document.querySelector('.personal');
  const preview = page.querySelector('#zoom');
  const enlarged = preview.querySelector('img');

  for (const button of page.querySelectorAll('.mobile')) {
    button.addEventListener('click', () => {
      const source = button.querySelector('img');
      enlarged.src = source.src;
      enlarged.alt = source.alt;
      preview.showModal();
    });
  }
  preview.querySelector('#exit').addEventListener('click', () => preview.close());
  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });

  const video = page.querySelector('video');
  const watch = page.querySelector('#watch');
  video.addEventListener('error', () => {
    video.hidden = true;
    const fallback = page.querySelector('#unavailable');
    fallback.hidden = false;
    fallback.querySelector('a').focus();
  });
  watch.addEventListener('click', () => {
    watch.hidden = true;
    video.hidden = false;
    video.src = video.dataset.src;
    video.focus();
    // Native controls remain available when autoplay is blocked.
    video.play().catch(() => {
      if (!video.error) video.focus();
    });
  });
})();
