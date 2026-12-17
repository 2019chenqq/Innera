(() => {
  const page = document.querySelector('.medical');
  for (const clip of page.querySelectorAll('.walk video')) {
    clip.addEventListener('error', () => {
      const link = document.createElement('a');
      const image = document.createElement('img');
      link.href = image.src = clip.poster;
      image.alt = '開啟完整截圖：' + clip.closest('figure').querySelector('h3').textContent;
      link.className = 'walk-preview';
      link.append(image);
      clip.nextElementSibling.textContent = '影片暫時無法播放，可點選截圖放大或使用下方醫療端 Demo。';
      clip.replaceWith(link);
    });
  }
  for (const group of page.querySelectorAll('.levels, .gallery')) {
    const buttons = group.querySelectorAll('[aria-pressed]');
    const panels = group.querySelectorAll('figure');
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach((item, position) => {
          item.setAttribute('aria-pressed', String(index === position));
          panels[position].hidden = index !== position;
        });
      });
    });
  }

  const viewer = page.querySelector('#viewer');
  const viewport = viewer.querySelector('.viewport');
  const photo = viewport.querySelector('img');
  const resize = viewer.querySelector('#resize');

  function setFullSize(full) {
    photo.classList.toggle('full', full);
    resize.textContent = full ? '符合視窗' : '原始大小';
    viewport.scrollTo(0, 0);
  }

  for (const button of page.querySelectorAll('.shot')) {
    button.addEventListener('click', () => {
      const source = button.querySelector('img');
      photo.src = source.src;
      photo.alt = source.alt;
      viewer.querySelector('#photo').textContent = source.alt;
      viewer.showModal();
      setFullSize(false);
    });
  }
  resize.addEventListener('click', () => setFullSize(!photo.classList.contains('full')));
  viewer.querySelector('#dismiss').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
