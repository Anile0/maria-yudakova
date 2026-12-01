const viewer = document.querySelector('#image-viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const fullImage = viewer.querySelector('img');
  const label = viewer.querySelector('p');
  let previousLink;

  document.querySelectorAll('a[data-enlarge]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      previousLink = link;
      const thumbnail = link.querySelector('img');
      label.textContent = thumbnail.alt;
      fullImage.alt = thumbnail.alt;
      fullImage.src = link.href;
      viewer.showModal();
    });
  });

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    previousLink?.focus();
  });
}
