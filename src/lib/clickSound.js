let context;
let enabled = true;

export function setClickSoundEnabled(value) {
  enabled = value;
}

export function initClickSound() {
  if (!("AudioContext" in window || "webkitAudioContext" in window)) return;

  const ClickContext = window.AudioContext || window.webkitAudioContext;

  const play = () => {
    if (!enabled) return;
    context ||= new ClickContext();
    if (context.state === "suspended") context.resume();

    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(240, now + 0.028);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, now);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.034);
  };

  document.addEventListener("click", play);
}
