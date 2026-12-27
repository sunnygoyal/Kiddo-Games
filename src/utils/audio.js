let audioCtx = null;
let soundEnabled = true;
let speechEnabled = true;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}
function setSoundEnabled(enabled) {
  soundEnabled = enabled;
}
function isSoundEnabled() {
  return soundEnabled;
}
function setSpeechEnabled(enabled) {
  speechEnabled = enabled;
}
function isSpeechEnabled() {
  return speechEnabled;
}
function playTrainWhistle(isDepart = false) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const playTone = (startTime, duration, freq1, freq2, gainVal) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = "sawtooth";
      osc2.type = "triangle";
      osc3.type = "sine";
      osc1.frequency.setValueAtTime(freq1, startTime);
      osc2.frequency.setValueAtTime(freq2, startTime);
      osc3.frequency.setValueAtTime(freq1 * 2, startTime);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, startTime);
      gain.gain.setValueAtTime(1e-3, startTime);
      gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.08);
      gain.gain.setValueAtTime(gainVal, startTime + duration - 0.1);
      gain.gain.linearRampToValueAtTime(1e-3, startTime + duration);
      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(startTime);
      osc2.start(startTime);
      osc3.start(startTime);
      osc1.stop(startTime + duration);
      osc2.stop(startTime + duration);
      osc3.stop(startTime + duration);
    };
    if (isDepart) {
      playTone(now, 0.4, 440, 554, 0.25);
      playTone(now + 0.5, 1.2, 440, 554, 0.35);
      playSteamRelease(now + 1.6);
    } else {
      playTone(now, 0.3, 440, 554, 0.28);
      playTone(now + 0.38, 0.45, 440, 554, 0.28);
    }
  } catch (err) {
    console.warn("Audio play error", err);
  }
}
function playCouplingSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(320, now);
    osc1.frequency.exponentialRampToValueAtTime(120, now + 0.12);
    gain1.gain.setValueAtTime(0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.15);
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "square";
    osc2.frequency.setValueAtTime(600, now + 0.08);
    osc2.frequency.exponentialRampToValueAtTime(200, now + 0.22);
    gain2.gain.setValueAtTime(1e-3, now);
    gain2.gain.setValueAtTime(0.3, now + 0.08);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.25);
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = "sine";
    bell.frequency.setValueAtTime(880, now + 0.15);
    bellGain.gain.setValueAtTime(0.2, now + 0.15);
    bellGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.45);
    bell.connect(bellGain);
    bellGain.connect(ctx.destination);
    bell.start(now + 0.15);
    bell.stop(now + 0.5);
  } catch (e) {
    console.warn(e);
  }
}
function playSteamRelease(customTime) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = customTime ?? ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(800, now);
    filter.Q.setValueAtTime(3, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-3, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.4);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.4);
  } catch (e) {
    console.warn(e);
  }
}
function playChugRhythm(count = 4, speedMs = 220) {
  if (!soundEnabled) return;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      playSingleChug();
    }, i * speedMs);
  }
}
function playSingleChug() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.1);
    oscGain.gain.setValueAtTime(0.2, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.12, now);
    noiseGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.08);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.09);
  } catch (e) {
    console.warn(e);
  }
}
const audioCache = /* @__PURE__ */ new Map();
function playRecordedAudio(url) {
  return new Promise((resolve) => {
    try {
      let audio = audioCache.get(url);
      if (!audio) {
        audio = new Audio(url);
        audio.preload = "auto";
        audioCache.set(url, audio);
      }
      audio.currentTime = 0;
      audio.volume = 0.95;
      const playPromise = audio.play();
      if (playPromise !== void 0) {
        playPromise.then(() => resolve(true)).catch((err) => {
          console.warn("Audio play error, falling back:", err);
          resolve(false);
        });
      } else {
        resolve(true);
      }
    } catch {
      resolve(false);
    }
  });
}
const ANIMAL_SOUNDS_MAP = {
  lion: "./sounds/lion.mp3",
  elephant: "./sounds/elephant.mp3",
  cow: "./sounds/cow.mp3",
  sheep: "./sounds/sheep.mp3",
  giraffe: "./sounds/giraffe.mp3",
  turtle: "./sounds/turtle.mp3",
  deer: "./sounds/deer.mp3",
  bear: "./sounds/bear.mp3",
  panda: "./sounds/panda.mp3",
  cat: "./sounds/cat.mp3",
  dog: "./sounds/dog.mp3",
  pig: "./sounds/pig.mp3",
  monkey: "./sounds/monkey.mp3",
  zebra: "./sounds/zebra.mp3",
  duck: "./sounds/duck.mp3",
  sea_lion: "./sounds/sea_lion.mp3",
  hippopotamus: "./sounds/hippopotamus.mp3",
  crab: "./sounds/crab.mp3",
  rooster: "./sounds/rooster.mp3",
  horse: "./sounds/horse.mp3",
  snake: "./sounds/snake.mp3",
  dinosaur: "./sounds/dinosaur.mp3",
  whale: "./sounds/whale.mp3",
  rhinoceros: "./sounds/rhinoceros.mp3",
  kangaroo: "./sounds/kangaroo.mp3",
  owl: "./sounds/owl.mp3",
  penguin: "./sounds/penguin.mp3",
  flamingo: "./sounds/flamingo.mp3",
  octopus: "./sounds/octopus.mp3"
};
function preloadAnimalSounds() {
  if (typeof window === "undefined") return;
  Object.values(ANIMAL_SOUNDS_MAP).forEach((url) => {
    if (!audioCache.has(url)) {
      try {
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = url;
        audioCache.set(url, audio);
      } catch (e) {
      }
    }
  });
}
function playAnimalSound(soundType, soundUrl, animalId) {
  if (!soundEnabled) return;
  const targetUrl = soundUrl || (animalId ? ANIMAL_SOUNDS_MAP[animalId] : void 0) || ANIMAL_SOUNDS_MAP[soundType];
  if (targetUrl) {
    playRecordedAudio(targetUrl).then((success) => {
      if (!success) {
        synthesizeAnimalFallback(soundType);
      }
    });
    return;
  }
  synthesizeAnimalFallback(soundType);
}
function playSynthesizedAnimalSound(soundType) {
  if (!soundEnabled) return;
  synthesizeAnimalFallback(soundType);
}
function synthesizeAnimalFallback(soundType) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    switch (soundType) {
      case "quack": {
        const quack = (t) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(400, t);
          osc.frequency.exponentialRampToValueAtTime(260, t + 0.14);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.16);
        };
        quack(now);
        quack(now + 0.18);
        break;
      }
      case "moo": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(130, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.5);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.65);
        break;
      }
      case "bark": {
        const bark = (t) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(320, t);
          osc.frequency.exponentialRampToValueAtTime(140, t + 0.12);
          gain.gain.setValueAtTime(0.35, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.13);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.14);
        };
        bark(now);
        bark(now + 0.16);
        break;
      }
      case "meow": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.linearRampToValueAtTime(700, now + 0.2);
        osc.frequency.linearRampToValueAtTime(520, now + 0.5);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.28, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
      }
      case "oink": {
        const oink = (t) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(300, t);
          osc.frequency.linearRampToValueAtTime(360, t + 0.08);
          gain.gain.setValueAtTime(0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.12);
        };
        oink(now);
        oink(now + 0.14);
        break;
      }
      case "baa": {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(240, now);
        lfo.frequency.setValueAtTime(8, now);
        lfoGain.gain.setValueAtTime(25, now);
        lfo.connect(osc.frequency);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.08);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.55);
        osc.stop(now + 0.55);
        break;
      }
      case "roar": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.linearRampToValueAtTime(160, now + 0.25);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.6);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.7);
        break;
      }
      case "trumpet": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(540, now + 0.2);
        osc.frequency.linearRampToValueAtTime(620, now + 0.35);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
      }
      case "bark_sea": {
        const arf = (t) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(260, t);
          osc.frequency.exponentialRampToValueAtTime(380, t + 0.08);
          osc.frequency.exponentialRampToValueAtTime(220, t + 0.16);
          gain.gain.setValueAtTime(0.28, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.2);
        };
        arf(now);
        arf(now + 0.22);
        break;
      }
      case "monkey": {
        const ooh = (t, freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.14);
        };
        ooh(now, 420);
        ooh(now + 0.14, 520);
        ooh(now + 0.28, 640);
        break;
      }
      case "hippo": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.35);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.42);
        break;
      }
      case "crab": {
        const click = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.2, t);
          gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.06);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.07);
        };
        click(now, 680);
        click(now + 0.1, 840);
        break;
      }
      case "rooster": {
        const crow = (t, f, dur) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.2, t);
          gain.gain.linearRampToValueAtTime(0.01, t + dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + dur);
        };
        crow(now, 380, 0.1);
        crow(now + 0.12, 480, 0.1);
        crow(now + 0.24, 420, 0.1);
        crow(now + 0.36, 620, 0.35);
        break;
      }
      case "horse": {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(560, now);
        osc.frequency.linearRampToValueAtTime(420, now + 0.4);
        lfo.frequency.setValueAtTime(10, now);
        lfoGain.gain.setValueAtTime(30, now);
        lfo.connect(osc.frequency);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.08);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.52);
        osc.stop(now + 0.52);
        break;
      }
      case "snake": {
        try {
          const bufferSize = Math.floor(ctx.sampleRate * 0.45);
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.22));
          }
          const noise = ctx.createBufferSource();
          noise.buffer = buffer;
          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(4500, now);
          filter.Q.setValueAtTime(3.2, now);
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(0.25, now + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.42);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          noise.start(now);
          noise.stop(now + 0.45);
        } catch {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(3600, now);
          osc.frequency.linearRampToValueAtTime(4200, now + 0.3);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.38);
        }
        break;
      }
      case "dinosaur": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(90, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.2);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.5);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        break;
      }
      case "whale": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.linearRampToValueAtTime(360, now + 0.3);
        osc.frequency.linearRampToValueAtTime(280, now + 0.6);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.28, now + 0.15);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.7);
        break;
      }
      case "rhino": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.25);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case "kangaroo": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.22);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
        break;
      }
      case "owl": {
        const hoo = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.01, t);
          gain.gain.linearRampToValueAtTime(0.25, t + 0.06);
          gain.gain.linearRampToValueAtTime(0.01, t + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        };
        hoo(now, 380);
        hoo(now + 0.26, 330);
        break;
      }
      case "penguin": {
        const chirp = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(f, t);
          osc.frequency.exponentialRampToValueAtTime(f + 160, t + 0.08);
          gain.gain.setValueAtTime(0.22, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.12);
        };
        chirp(now, 680);
        chirp(now + 0.12, 820);
        break;
      }
      case "flamingo": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(290, now + 0.2);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.05);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
        break;
      }
      case "octopus": {
        const bloop = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          osc.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.1);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.14);
        };
        bloop(now, 380);
        bloop(now + 0.14, 480);
        bloop(now + 0.28, 600);
        break;
      }
      default: {
        const notes = [440, 554, 659, 880];
        const freq = notes[Math.floor(Math.random() * notes.length)];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.38);
        break;
      }
    }
  } catch (e) {
    console.warn(e);
  }
}
function speakAnimalName(name) {
  if (!speechEnabled) return;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(name);
      utterance.rate = 0.95;
      utterance.pitch = 1.25;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech error", e);
    }
  }
}
function speakAlphabet(letter, word) {
  if (!speechEnabled) return;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const text = `${letter}! ${letter} is for ${word}!`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.92;
      utterance.pitch = 1.3;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech error", e);
    }
  }
}
function speakVehicle(name) {
  if (!speechEnabled) return;
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(name);
      utterance.rate = 0.95;
      utterance.pitch = 1.25;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech error", e);
    }
  }
}
function playSynthesizedAlphabetNote(soundType) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const noteMap = {
      marimba_A: 440,
      marimba_B: 493.88,
      marimba_C: 523.25,
      marimba_D: 587.33,
      marimba_E: 659.25,
      marimba_F: 698.46,
      marimba_G: 783.99
    };
    const freq = noteMap[soundType] || 523.25;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.45);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.5);
    osc2.stop(now + 0.5);
  } catch (e) {
    console.warn(e);
  }
}
function playSynthesizedVehicleSound(soundType) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    switch (soundType) {
      case "bike_bell": {
        const ding = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.3, t);
          gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        };
        ding(now, 1975);
        ding(now + 0.12, 2349);
        break;
      }
      case "car_horn": {
        const beep = (t) => {
          [392, 494].forEach((f) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(f, t);
            gain.gain.setValueAtTime(0.18, t);
            gain.gain.linearRampToValueAtTime(0.01, t + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.13);
          });
        };
        beep(now);
        beep(now + 0.15);
        break;
      }
      case "bus_horn":
      case "truck_horn": {
        const baseFreq = soundType === "truck_horn" ? 220 : 330;
        [baseFreq, baseFreq * 1.25].forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.25, now);
          gain.gain.linearRampToValueAtTime(0.01, now + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.38);
        });
        break;
      }
      case "fire_siren": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(650, now);
        osc.frequency.linearRampToValueAtTime(1050, now + 0.3);
        osc.frequency.linearRampToValueAtTime(650, now + 0.6);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.7);
        break;
      }
      case "police_siren": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        for (let i = 0; i < 4; i++) {
          const t = now + i * 0.12;
          osc.frequency.setValueAtTime(600, t);
          osc.frequency.linearRampToValueAtTime(1100, t + 0.06);
          osc.frequency.linearRampToValueAtTime(600, t + 0.12);
        }
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.52);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.55);
        break;
      }
      case "ambulance_siren": {
        const tone = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.linearRampToValueAtTime(0.01, t + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        };
        tone(now, 880);
        tone(now + 0.24, 659);
        break;
      }
      case "mail_chime": {
        const chime = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.3, t);
          gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.38);
        };
        chime(now, 659);
        chime(now + 0.18, 523);
        break;
      }
      case "fedex_chime": {
        const chime = (t, f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.28, t);
          gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.32);
        };
        chime(now, 587);
        chime(now + 0.12, 740);
        chime(now + 0.24, 880);
        [370, 466].forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(f, now + 0.38);
          gain.gain.setValueAtTime(0.14, now + 0.38);
          gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + 0.38);
          osc.stop(now + 0.52);
        });
        break;
      }
      case "moto_rev": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.linearRampToValueAtTime(260, now + 0.2);
        osc.frequency.linearRampToValueAtTime(140, now + 0.45);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.48);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
        break;
      }
      case "rickshaw_putt": {
        for (let i = 0; i < 4; i++) {
          const t = now + i * 0.09;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(180, t);
          osc.frequency.exponentialRampToValueAtTime(90, t + 0.06);
          gain.gain.setValueAtTime(0.3, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.07);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.08);
        }
        break;
      }
      default: {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.linearRampToValueAtTime(180, now + 0.18);
        osc.frequency.linearRampToValueAtTime(95, now + 0.4);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
        break;
      }
    }
  } catch (e) {
    console.warn(e);
  }
}
function playDayNightChime(isNight) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = isNight ? [1046.5, 880, 698.46, 587.33, 523.25] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(1e-3, now + idx * 0.1);
      gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.1 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.5);
    });
  } catch (e) {
    console.warn(e);
  }
}
let activeRainSource = null;
function startRainSound() {
  if (!soundEnabled) return;
  stopRainSound();
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      output[i] = (b0 + b1 + b2 + white * 0.5362) * 0.08;
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1e-3, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.4);
    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    whiteNoise.start(now);
    activeRainSource = { source: whiteNoise, gain };
  } catch (e) {
    console.warn(e);
  }
}
function stopRainSound() {
  if (activeRainSource) {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      activeRainSource.gain.gain.linearRampToValueAtTime(1e-3, now + 0.3);
      const src = activeRainSource.source;
      setTimeout(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
        }
      }, 350);
    } catch {
    }
    activeRainSource = null;
  }
}
function playAirplaneSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 4.2;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(160, now + duration * 0.4);
    osc.frequency.linearRampToValueAtTime(115, now + duration);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(280, now);
    osc2.frequency.linearRampToValueAtTime(230, now + duration);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(650, now);
    gain.gain.setValueAtTime(1e-3, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.8);
    gain.gain.setValueAtTime(0.18, now + duration - 1);
    gain.gain.linearRampToValueAtTime(1e-3, now + duration);
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration);
    osc2.stop(now + duration);
  } catch (e) {
    console.warn(e);
  }
}
function playHelicopterSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const duration = 4.2;
    const chopRate = 0.12;
    for (let t = 0; t < duration; t += chopRate) {
      const hitTime = now + t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(90, hitTime);
      osc.frequency.exponentialRampToValueAtTime(45, hitTime + 0.08);
      const envelope = Math.sin(t / duration * Math.PI) * 0.28;
      gain.gain.setValueAtTime(envelope, hitTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, hitTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(hitTime);
      osc.stop(hitTime + 0.09);
    }
  } catch (e) {
    console.warn(e);
  }
}
function playBirdsSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const chirps = [
      { delay: 0.1, f1: 2400, f2: 3200, dur: 0.12 },
      { delay: 0.35, f1: 2800, f2: 3600, dur: 0.14 },
      { delay: 0.65, f1: 3e3, f2: 2400, dur: 0.1 },
      { delay: 1.1, f1: 2600, f2: 3400, dur: 0.13 },
      { delay: 1.45, f1: 3200, f2: 3800, dur: 0.12 },
      { delay: 1.8, f1: 2900, f2: 2500, dur: 0.11 },
      { delay: 2.3, f1: 2700, f2: 3500, dur: 0.15 }
    ];
    chirps.forEach(({ delay, f1, f2, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const t = now + delay;
      osc.frequency.setValueAtTime(f1, t);
      osc.frequency.linearRampToValueAtTime(f2, t + dur * 0.7);
      osc.frequency.linearRampToValueAtTime(f1, t + dur);
      gain.gain.setValueAtTime(1e-3, t);
      gain.gain.linearRampToValueAtTime(0.14, t + dur * 0.3);
      gain.gain.linearRampToValueAtTime(1e-3, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  } catch (e) {
    console.warn(e);
  }
}
export {
  ANIMAL_SOUNDS_MAP,
  getAudioContext,
  isSoundEnabled,
  isSpeechEnabled,
  playAirplaneSound,
  playAnimalSound,
  playBirdsSound,
  playChugRhythm,
  playCouplingSound,
  playDayNightChime,
  playHelicopterSound,
  playRecordedAudio,
  playSingleChug,
  playSteamRelease,
  playSynthesizedAlphabetNote,
  playSynthesizedAnimalSound,
  playSynthesizedVehicleSound,
  playTrainWhistle,
  preloadAnimalSounds,
  setSoundEnabled,
  setSpeechEnabled,
  speakAlphabet,
  speakAnimalName,
  speakVehicle,
  startRainSound,
  stopRainSound
};
