const PASSWORD = "jennyteamo";

const lockScreen = document.queryElementById("lock-screen");
const letter = document.getElementById("letter");
const form = document.getElementById("password-form");
const passwordInput = document.getElementById("password");
const error = document.getElementById("password-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value === PASSWORD) {
    lockScreen.style.transition = "opacity .55s ease, transform .55s ease";
    lockScreen.style.opacity = "0";
    lockScreen.style.transform = "scale(1.02)";

    window.setTimeout(() => {
      lockScreen.hidden = true;
      letter.hidden = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 550);
  } else {
    error.textContent = "Senha incorreta. Tente mais uma vez.";
    passwordInput.select();
  }
});

passwordInput.addEventListener("input", () => {
  error.textContent = "";
});

const soundToggle = document.getElementById("sound-toggle");
let audioContext;
let ambientNodes;

function stopAmbient() {
  if (ambientNodes) {
    ambientNodes.forEach((node) => node.stop());
    ambientNodes = null;
  }
}

soundToggle.addEventListener("click", () => {
  const isPlaying = soundToggle.getAttribute("aria-pressed") === "true";

  if (isPlaying) {
    stopAmbient();
    soundToggle.setAttribute("aria-pressed", "false");
    return;
  }

  audioContext ||= new AudioContext();
  const master = audioContext.createGain();
  master.gain.value = 0.018;
  master.connect(audioContext.destination);

  ambientNodes = [174, 261.63, 349.23].map((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? 0.7 : 0.25;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    return oscillator;
  });

  soundToggle.setAttribute("aria-pressed", "true");
});
