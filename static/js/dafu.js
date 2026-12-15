// Keep native controls available without JavaScript.
const film = document.querySelector('#dafu');
const playback = document.querySelector('.playback');

function updatePlayer() {
  const playing = !film.paused && !film.ended;
  playback.classList.toggle('playing', playing);
  playback.setAttribute('aria-label', (playing ? 'Pause' : 'Play') + ' Dafu animation');
}

function useNativePlayer() {
  playback.hidden = true;
  film.controls = true;
}

playback.addEventListener('click', () => {
  if (film.paused) {
    film.play().catch(error => {
      // A second tap can pause playback before the first frame is ready.
      if (error.name !== 'AbortError') useNativePlayer();
    });
  } else {
    film.pause();
  }
});
film.addEventListener('play', updatePlayer);
film.addEventListener('pause', updatePlayer);
film.addEventListener('ended', updatePlayer);
film.addEventListener('error', useNativePlayer);
film.controls = false;
// Autoplay may already have started by the time this script runs.
updatePlayer();
playback.hidden = false;
