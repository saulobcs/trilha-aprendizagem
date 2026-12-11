export const AudioService = {
  falar(texto, aoTerminar = null) {
    if (!("speechSynthesis" in window) || !texto) {
      if (typeof aoTerminar === "function") aoTerminar();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = "pt-BR";
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    utterance.onend = () => {
      if (typeof aoTerminar === "function") aoTerminar();
    };
    utterance.onerror = () => {
      if (typeof aoTerminar === "function") aoTerminar();
    };
    window.speechSynthesis.speak(utterance);
  },

  tocarSucesso() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "sine";
      const agora = ctx.currentTime;
      osc.frequency.setValueAtTime(523.25, agora);
      osc.frequency.exponentialRampToValueAtTime(659.25, agora + 0.1);
      osc.frequency.exponentialRampToValueAtTime(783.99, agora + 0.2);

      gain.gain.setValueAtTime(0.25, agora);
      gain.gain.exponentialRampToValueAtTime(0.01, agora + 0.35);

      osc.start(agora);
      osc.stop(agora + 0.35);
      setTimeout(() => ctx.close(), 450);
    } catch {
      // Ignora caso o navegador bloqueie áudio antes de gesto
    }
  },

  tocarToqueSuave() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "sine";
      const agora = ctx.currentTime;
      osc.frequency.setValueAtTime(440, agora);
      gain.gain.setValueAtTime(0.12, agora);
      gain.gain.exponentialRampToValueAtTime(0.01, agora + 0.12);

      osc.start(agora);
      osc.stop(agora + 0.12);
      setTimeout(() => ctx.close(), 200);
    } catch {
      // Ignora se indisponível
    }
  },

  vibrarCurto() {
    if ("vibrate" in navigator) {
      try {
        navigator.vibrate(50);
      } catch {
        // Ignora se indisponível
      }
    }
  }
};
