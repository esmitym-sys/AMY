(() => {
  const supportedAudio = window.AudioContext || window.webkitAudioContext;
  const clickableSelector = "button, a.button, .site-menu a, .social-links a, .location-button, .event-card__link, .main-nav__back, .back-link, .filter-button, .media-card";
  let audioContext;

  function playSoftChime() {
    if (!supportedAudio) return;
    try {
      audioContext ||= new supportedAudio();
      if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
      const now = audioContext.currentTime;
      const notes = [
        { frequency: 740, delay: 0, volume: 0.035 },
        { frequency: 988, delay: 0.035, volume: 0.026 }
      ];
      for (const note of notes) {
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        const start = now + note.delay;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(note.frequency, start);
        envelope.gain.setValueAtTime(0.0001, start);
        envelope.gain.exponentialRampToValueAtTime(note.volume, start + 0.008);
        envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.105);
        oscillator.connect(envelope);
        envelope.connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.11);
      }
    } catch {
      // Si el navegador no permite Web Audio, los controles siguen funcionando sin sonido.
    }
  }

  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest(clickableSelector) : null;
    if (!target || target.matches(":disabled, [aria-disabled='true'], [data-sound='off']")) return;
    playSoftChime();
  }, { passive: true });

  // GUÍA VERDE: en galerías e historial se usa audio/musica-principal.mp3, activado solo al tocar la nota.
  const pageMusic = document.getElementById("pageMusic");
  const pageMusicButton = document.getElementById("pageMusicButton");
  if (pageMusic && pageMusicButton) {
    const setPageMusicState = playing => {
      pageMusicButton.textContent = playing ? "Ⅱ" : "♫";
      pageMusicButton.setAttribute("aria-pressed", String(playing));
      pageMusicButton.setAttribute("aria-label", playing ? "Pausar música" : "Activar música");
      pageMusicButton.title = playing ? "Pausar música" : "Activar música";
    };
    pageMusicButton.addEventListener("click", async () => {
      if (pageMusic.paused) {
        try { await pageMusic.play(); setPageMusicState(true); }
        catch { pageMusicButton.title = "Revisa el archivo audio/musica-principal.mp3"; }
      } else { pageMusic.pause(); setPageMusicState(false); }
    });
    pageMusic.addEventListener("play", () => setPageMusicState(true));
    pageMusic.addEventListener("pause", () => setPageMusicState(false));
  }
})();
