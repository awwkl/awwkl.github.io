for (const video of document.querySelectorAll('.task-preview video')) {
  const entry = video.closest('.entry');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function start() {
    if (reducedMotion.matches || !video.paused) return;
    video.currentTime = 0;
    video.play().catch(stop);
  }
  function stop() {
    video.pause();
    video.classList.remove('playing');
  }

  video.addEventListener('playing', () => video.classList.add('playing'));
  video.addEventListener('ended', stop);
  video.addEventListener('error', stop);
  entry.addEventListener('mouseenter', start);
  entry.addEventListener('mouseleave', stop);
  entry.addEventListener('focus', start);
  entry.addEventListener('blur', stop);
  reducedMotion.addEventListener('change', stop);
}
