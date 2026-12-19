for (const button of document.querySelectorAll('button[data-video]')) {
  const film = document.getElementById(button.dataset.video);
  const title = button.innerHTML;
  film.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if (other !== film) other.pause() });
    button.textContent = 'Пауза';
    button.setAttribute('aria-label','Пауза');
  });
  const label=button.getAttribute('aria-label');
  film.addEventListener('pause', () => {button.innerHTML=title;button.setAttribute('aria-label',label)});
  button.addEventListener('click', async () => {
    if (!film.paused) { film.pause(); return }
    film.scrollIntoView({block:'nearest'});
    try {await film.play()} catch {
      const file=document.createElement('a');
      file.textContent='Открыть видео MP4';
      file.href=film.src;
      button.replaceWith(file);
    }
  });
}
