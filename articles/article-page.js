(() => {
  const content = document.querySelector('.article-content');
  if (!content) return;

  const toc = document.querySelector('.article-toc');
  const headings = [...content.querySelectorAll('h2, h3')].filter(
    heading => heading.getClientRects().length && getComputedStyle(heading).visibility === 'visible' && heading.textContent.trim()
  );
  let nextId = 1;
  if (headings.length >= 2) {
    for (const heading of headings) {
      if (!heading.id) {
        let id;
        do { id = 'article-section-' + nextId++; } while (document.getElementById(id));
        heading.id = id;
      }
      const link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.id);
      link.textContent = heading.textContent.trim();
      if (heading.matches('h3')) link.className = 'toc-subheading';
      toc.append(link);
    }
    toc.hidden = false;
  }

  // 只計可見正文。中文每字、連續拉丁字母或數字每組各算一個閱讀單位。
  const units = content.innerText.match(/\p{Script=Han}|[\p{Script=Latin}\p{N}]+/gu) || [];
  const time = document.querySelector('[data-reading-time]');
  if (units.length) {
    time.textContent = '約 ' + Math.ceil(units.length / 300) + ' 分鐘閱讀';
    time.hidden = false;
  }
  for (const table of content.querySelectorAll('table')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'article-table-scroll';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', table.caption?.textContent || '文章表格');
    table.before(wrapper);
    wrapper.append(table);
  }
})();
