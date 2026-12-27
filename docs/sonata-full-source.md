# Sonata — Music Theory & Ear Training App (Full Source)

## Quick Summary

**Sonata** (`sonata.`) is a zero-dependency, local-first music theory & ear training web app.
- **Folder:** `C:\Users\12\Desktop\sonata`
- **Default local port:** `8084` (`npm start` or `node server.js 8084`)
- **Tests:** `npm test` (`node --test test/*.test.js` — 4/4 passing)
- **Design:** Warm alabaster (`#F7F6F2`) / obsidian (`#111214`), white eighth-note mark on obsidian squircle, iPhone 15 (`393×852`) optimized with low-latency `pointerdown` piano, iOS 17+ `audioSession.type = "playback"` silent-switch support, and `apple-touch-icon.png`.
- **Core features:** FSRS theory flashcards with live staff & piano, **23-item Theory Lab** (`Intervals → Triads → 7th Chords → Progressions`, incl. `C+`, `Cø7`, `C°7`, `iiø–V–i`, 12-bar blues), **48/48 handcrafted multi-slide interactive Roadmap lessons** across 11 chapters (Foundations → Intermediate → Advanced, treble/bass/grand staff, rhythm/meter, modes, modulation, counterpoint, extensions, odd meters), **6-mode Ear Training studio** (all 12 Intervals w/ melodic/harmonic toggle, functional Scale Degrees over a tonic drone, Chords, Scales/Modes, Harmony progressions, Rhythm + live BPM TAP BEAT pad, plus `All 12 Keys` toggle), and XP tracks (`Ear`, `Theory`, `Harmony`).

## Included Files (25)

- `favicon.svg`
- `index.html`
- `js/app.js`
- `js/audio.js`
- `js/data.js`
- `js/ear.js`
- `js/fsrs.js`
- `js/lab.js`
- `js/lessons-l1.js`
- `js/lessons-l2.js`
- `js/lessons-l3.js`
- `js/lessons.js`
- `js/library.js`
- `js/piano.js`
- `js/roadmap.js`
- `js/staff.js`
- `js/store.js`
- `js/study.js`
- `js/theory.js`
- `js/xp.js`
- `manifest.json`
- `package.json`
- `server.js`
- `style.css`
- `test/smoke.test.js`

---

## Raw Source Code

### `favicon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="8" fill="#111214"/>
  <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <!-- Minimalist white eighth note -->
  <ellipse cx="12.2" cy="21.4" rx="4.2" ry="3.1" transform="rotate(-18 12.2 21.4)" fill="#FFFFFF"/>
  <path d="M15.8 20.6 V8.6 C18.8 9.2 22 11.4 22.2 14.8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

### `index.html`

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; frame-src 'none'">
  <title>Sonata — Music Theory &amp; Ear Training</title>
  <meta name="theme-color" content="#F7F6F2">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="Sonata">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="format-detection" content="telephone=no">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="icons/apple-touch-icon.png">
  <link rel="manifest" href="manifest.json">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="shell">
    <!-- Desktop Sidebar / Mobile Bottom Tab Bar -->
    <nav class="nav" aria-label="Main navigation">
      <button type="button" class="brand" id="btn-logo-home" aria-label="Sonata home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <ellipse cx="9.2" cy="16.4" rx="3.4" ry="2.5" transform="rotate(-18 9.2 16.4)" fill="#FFFFFF"/>
            <path d="M12 15.6 V6.2 C14.6 6.8 17.2 8.6 17.4 11.4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </span>
        <span>sonata<span class="brand-dot">.</span></span>
      </button>

      <button type="button" class="btn-sidebar-add" id="btn-sidebar-add">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>Add Card</span>
      </button>

      <div class="nav-links">
        <button type="button" class="nav-item active" data-view="view-today">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
          <span>Today</span>
          <span class="nav-badge hidden" id="nav-due-badge">0</span>
        </button>

        <button type="button" class="nav-item" data-view="view-lab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><line x1="9" y1="5" x2="9" y2="13"/><line x1="15" y1="5" x2="15" y2="13"/><line x1="3" y1="13" x2="21" y2="13"/></svg>
          <span>Lab</span>
        </button>

        <button type="button" class="nav-item" data-view="view-ear">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>
          <span>Ear</span>
        </button>

        <button type="button" class="nav-item" data-view="view-roadmap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h4a4 4 0 0 0 4-4v-4a2 2 0 0 1 2-2"/></svg>
          <span>Roadmap</span>
        </button>

        <button type="button" class="nav-item" data-view="view-library">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><line x1="7" y1="20" x2="17" y2="20"/></svg>
          <span>Library</span>
        </button>
      </div>

      <div class="nav-footer">
        <button type="button" class="nav-footer-btn" id="btn-theme-toggle">Dark mode</button>
        <button type="button" class="nav-footer-btn is-muted" id="btn-reset-all" title="Reset progress">Reset</button>
      </div>
    </nav>

    <!-- Mobile Sticky Frosted Top Bar (iPhone 15 safe-area ready) -->
    <header class="mobile-header">
      <button type="button" class="brand" id="btn-mobile-home" aria-label="Sonata home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <ellipse cx="9.2" cy="16.4" rx="3.4" ry="2.5" transform="rotate(-18 9.2 16.4)" fill="#FFFFFF"/>
            <path d="M12 15.6 V6.2 C14.6 6.8 17.2 8.6 17.4 11.4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </span>
        <span>sonata<span class="brand-dot">.</span></span>
      </button>
      <div class="mobile-actions">
        <button type="button" class="mobile-icon-btn" id="btn-mobile-add" aria-label="Add card">+</button>
        <button type="button" class="mobile-icon-btn" id="btn-mobile-theme" aria-label="Toggle theme">☾</button>
      </div>
    </header>

    <!-- Main Centered Content -->
    <main class="content">
      <section id="view-today" class="view active"></section>
      <section id="view-lab" class="view"></section>
      <section id="view-ear" class="view"></section>
      <section id="view-roadmap" class="view"></section>
      <section id="view-library" class="view"></section>
    </main>
  </div>

  <!-- Add Card Modal -->
  <div class="modal-overlay hidden" id="add-modal" role="dialog" aria-modal="true" aria-labelledby="add-modal-title">
    <div class="modal-card">
      <div class="modal-head">
        <h3 id="add-modal-title">New flashcard</h3>
        <button type="button" class="icon-btn" id="btn-close-add" aria-label="Close">×</button>
      </div>
      <form id="add-form">
        <label class="field">
          <span>Question</span>
          <input type="text" id="add-front" placeholder="e.g. What is a tritone substitution?" required>
        </label>
        <label class="field">
          <span>Answer</span>
          <input type="text" id="add-back" placeholder="e.g. Swap V7 with the bII7 chord" required>
        </label>
        <label class="field">
          <span>Deck</span>
          <input type="text" id="add-deck" value="Harmony" placeholder="Intervals, Chords, Harmony…">
        </label>
        <label class="field">
          <span>Notes (optional)</span>
          <textarea id="add-desc" rows="2" placeholder="Example song or mnemonic…"></textarea>
        </label>
        <button type="submit" class="btn btn-primary btn-cta-full">Save card</button>
      </form>
    </div>
  </div>

  <div class="toast-container" id="toast-container" role="status" aria-live="polite"></div>

  <script type="module" src="js/app.js"></script>
</body>
</html>
```

### `js/app.js`

```javascript
/**
 * Sonata — Main Application Orchestrator
 */

import { getState, saveState, subscribe, showToast } from './store.js';
import { renderToday, isStudying, exitStudy } from './study.js';
import { renderLab } from './lab.js';
import { renderEar } from './ear.js';
import { renderRoadmap } from './roadmap.js';
import { renderLibrary, initAddModal, openAddModal } from './library.js';
import { stopAllAudio } from './audio.js';

const VIEWS = ['view-today', 'view-lab', 'view-ear', 'view-roadmap', 'view-library'];
let currentView = 'view-today';

function applyTheme(theme) {
  const resolved = theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;
  document.documentElement.setAttribute('data-theme', resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', resolved === 'dark' ? '#111214' : '#F7F6F2');
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) btn.textContent = resolved === 'dark' ? 'Light mode' : 'Dark mode';
  const mobBtn = document.getElementById('btn-mobile-theme');
  if (mobBtn) mobBtn.textContent = resolved === 'dark' ? '☀' : '☾';
}

function toggleTheme() {
  const state = getState();
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  state.theme = cur === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme(state.theme);
}

function switchView(viewId) {
  if (!VIEWS.includes(viewId)) return;
  if (isStudying() && viewId !== 'view-today') exitStudy();
  stopAllAudio();
  currentView = viewId;

  for (const id of VIEWS) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active', id === viewId);
  }
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
  });

  if (viewId === 'view-today') renderToday();
  else if (viewId === 'view-lab') renderLab();
  else if (viewId === 'view-ear') renderEar();
  else if (viewId === 'view-roadmap') renderRoadmap();
  else if (viewId === 'view-library') renderLibrary();

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function boot() {
  applyTheme(getState().theme || 'light');
  initAddModal();

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-view]');
    if (nav) switchView(nav.getAttribute('data-view'));
  });

  document.getElementById('btn-sidebar-add')?.addEventListener('click', openAddModal);
  document.getElementById('btn-mobile-add')?.addEventListener('click', openAddModal);
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-mobile-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-logo-home')?.addEventListener('click', () => switchView('view-today'));
  document.getElementById('btn-mobile-home')?.addEventListener('click', () => switchView('view-today'));

  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    localStorage.removeItem('sonata_state_v1');
    showToast('Progress reset — reloading…', 'info');
    setTimeout(() => location.reload(), 450);
  });

  subscribe(() => {
    if (currentView === 'view-today') renderToday();
    else if (currentView === 'view-roadmap') renderRoadmap();
  });

  switchView('view-today');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
```

### `js/audio.js`

```javascript
/**
 * Sonata — Zero-Dependency Web Audio API Polyphonic Piano Synth
 * Warm electric-piano/felt-piano timbre with soft low-pass filter & ADSR.
 */

import { midiToFreq } from './theory.js';

let ctx = null;
let masterGain = null;
let unlockBound = false;
const scheduledTimers = new Set();

function configureAudioSession() {
  try {
    if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== 'playback') {
      // iOS 17+ / iPhone 15: play audio even when silent switch is active
      navigator.audioSession.type = 'playback';
    }
  } catch {
    // Ignore on browsers without audioSession support
  }
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  configureAudioSession();
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.28;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2600;
    filter.Q.value = 0.7;
    masterGain.connect(filter);
    filter.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function unlockAudio() {
  const audio = ensureContext();
  if (!audio) return;
  try {
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    // Play a 1-sample silent buffer to firmly unlock iOS Safari Web Audio
    const buffer = audio.createBuffer(1, 1, audio.sampleRate || 22050);
    const src = audio.createBufferSource();
    src.buffer = buffer;
    src.connect(audio.destination);
    src.start(0);
  } catch {
    // Ignore unlock errors
  }
}

if (typeof window !== 'undefined' && !unlockBound) {
  unlockBound = true;
  const onFirstGesture = () => {
    unlockAudio();
    if (ctx && ctx.state === 'running') {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
      window.removeEventListener('click', onFirstGesture, true);
    }
  };
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
  window.addEventListener('click', onFirstGesture, { capture: true, passive: true });
}

export function stopAllAudio() {
  for (const id of scheduledTimers) clearTimeout(id);
  scheduledTimers.clear();
}

export function playNote(midi, { duration = 0.9, delay = 0, velocity = 0.85 } = {}) {
  const audio = ensureContext();
  if (!audio || !masterGain) return;
  const now = audio.currentTime + Math.max(0, delay);
  const freq = midiToFreq(midi);

  const noteGain = audio.createGain();
  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(Math.max(0.01, velocity * 0.75), now + 0.014);
  noteGain.gain.exponentialRampToValueAtTime(Math.max(0.001, velocity * 0.34), now + 0.16);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  noteGain.connect(masterGain);

  // Warm fundamental + subtle soft overtone
  const osc1 = audio.createOscillator();
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, now);

  const osc2 = audio.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);
  const overtoneGain = audio.createGain();
  overtoneGain.gain.value = 0.16;

  const osc3 = audio.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(freq * 3, now);
  const thirdGain = audio.createGain();
  thirdGain.gain.value = 0.04;

  osc1.connect(noteGain);
  osc2.connect(overtoneGain);
  overtoneGain.connect(noteGain);
  osc3.connect(thirdGain);
  thirdGain.connect(noteGain);

  osc1.start(now);
  osc2.start(now);
  osc3.start(now);
  const stopAt = now + duration + 0.06;
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  osc3.stop(stopAt);
}

export function playChord(midis = [], { duration = 1.25, strum = 0.025, velocity = 0.65 } = {}) {
  const scaledVel = velocity / Math.max(1, Math.sqrt(midis.length / 2.2));
  midis.forEach((m, i) => playNote(m, { duration, delay: i * strum, velocity: scaledVel }));
}

export function playInterval(midis = [], { melodic = true, gap = 0.55 } = {}) {
  if (!midis.length) return;
  if (melodic) {
    midis.forEach((m, i) => playNote(m, { duration: 0.75, delay: i * gap, velocity: 0.85 }));
  } else {
    playChord(midis, { duration: 1.2, strum: 0.015 });
  }
}

export function playScale(midis = [], { step = 0.24 } = {}) {
  midis.forEach((m, i) => playNote(m, { duration: 0.48, delay: i * step, velocity: 0.78 }));
}

export function playProgression(chords = [], { beat = 0.92 } = {}) {
  chords.forEach((midis, idx) => {
    const t = setTimeout(() => {
      scheduledTimers.delete(t);
      playChord(midis, { duration: beat * 0.95, strum: 0.028, velocity: 0.7 });
    }, idx * beat * 1000);
    scheduledTimers.add(t);
  });
}

export function playClick({ accent = false, delay = 0, volume = 0.55 } = {}) {
  const audio = ensureContext();
  if (!audio || !masterGain) return;
  const now = audio.currentTime + Math.max(0, delay);

  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(accent ? 1320 : 880, now);
  osc.frequency.exponentialRampToValueAtTime(accent ? 520 : 380, now + 0.035);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(accent ? volume : volume * 0.62, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.07);
}

/**
 * Plays a pattern of beats where each entry is 2 (accent), 1 (normal), or 0 (rest).
 */
export function playRhythm(pattern = [], { bpm = 108, subdivision = 1 } = {}) {
  const stepSec = (60 / Math.max(40, bpm)) / Math.max(1, subdivision);
  pattern.forEach((hit, i) => {
    if (hit > 0) {
      playClick({ accent: hit >= 2, delay: i * stepSec, volume: hit >= 2 ? 0.7 : 0.48 });
    }
  });
}

/**
 * Soft sustained tonic drone for functional scale-degree ear training (audiation).
 */
export function playDrone(midi = 48, { duration = 2.6, volume = 0.16 } = {}) {
  const audio = ensureContext();
  if (!audio || !masterGain) return;
  const now = audio.currentTime;
  const freq = midiToFreq(midi);

  const g = audio.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(volume, now + 0.18);
  g.gain.setValueAtTime(volume, Math.max(now + 0.2, now + duration - 0.35));
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  const osc1 = audio.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, now);

  const osc2 = audio.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, now);
  const g2 = audio.createGain();
  g2.gain.value = 0.08;

  osc1.connect(g);
  osc2.connect(g2);
  g2.connect(g);
  g.connect(masterGain);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

/**
 * Plays tonic reference chord/drone followed by the target scale degree.
 */
export function playScaleDegree(rootMidi = 60, semitones = 0) {
  playDrone(rootMidi - 12, { duration: 2.3, volume: 0.2 });
  playNote(rootMidi, { duration: 0.5, delay: 0.1, velocity: 0.55 });
  playNote(rootMidi + semitones, { duration: 1.0, delay: 0.85, velocity: 0.88 });
}
```

### `js/data.js`

```javascript
/**
 * Sonata — Curated Music Theory Curriculum
 * 1. Starter FSRS Flashcards (with playable MIDI examples)
 * 2. Theory Lab Graph (Intervals -> Triads -> Seventh Chords -> Progressions)
 * 3. Foundations -> Intermediate -> Advanced Roadmap (with playable examples)
 */

// =========================================================================
// 1. Starter FSRS Flashcards
// =========================================================================
export const STARTER_CARDS = [
  { id: 'fc-m3', deck: 'Intervals', front: 'Minor 3rd (m3)', back: '3 semitones', desc: 'Wistful, warm sadness. Song cue: Greensleeves.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'fc-M3', deck: 'Intervals', front: 'Major 3rd (M3)', back: '4 semitones', desc: 'Bright, sunny, settled. Song cue: When the Saints Go Marching In.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'fc-P4', deck: 'Intervals', front: 'Perfect 4th (P4)', back: '5 semitones', desc: 'Open, expectant, noble. Song cue: Here Comes the Bride.', play: { kind: 'interval', midis: [60, 65] } },
  { id: 'fc-TT', deck: 'Intervals', front: 'Tritone (TT)', back: '6 semitones', desc: 'Exact half of an octave. Unstable pull toward resolution.', play: { kind: 'interval', midis: [60, 66] } },
  { id: 'fc-P5', deck: 'Intervals', front: 'Perfect 5th (P5)', back: '7 semitones', desc: 'Open, heroic, consonant. Song cue: Star Wars theme.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'fc-M7', deck: 'Intervals', front: 'Major 7th (M7)', back: '11 semitones', desc: 'One half-step below the octave. Dreamy, shimmering tension.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'fc-maj', deck: 'Chords', front: 'Major Triad formula', back: '1 – 3 – 5  (0, 4, 7)', desc: 'Major 3rd on bottom + Minor 3rd on top. Bright and stable.', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'fc-min', deck: 'Chords', front: 'Minor Triad formula', back: '1 – ♭3 – 5  (0, 3, 7)', desc: 'Minor 3rd on bottom + Major 3rd on top. Reflective mood.', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'fc-dim', deck: 'Chords', front: 'Diminished Triad formula', back: '1 – ♭3 – ♭5  (0, 3, 6)', desc: 'Two stacked minor 3rds. Dramatic tension leading to tonic.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'fc-aug', deck: 'Chords', front: 'Augmented Triad formula', back: '1 – 3 – ♯5  (0, 4, 8)', desc: 'Two stacked major 3rds. Symmetrical, dreamy, unresolved.', play: { kind: 'chord', midis: [60, 64, 68] } },
  { id: 'fc-maj7', deck: 'Chords', front: 'C Major 7 (Cmaj7)', back: 'C – E – G – B', desc: 'Formula 1–3–5–7. Lush, warm jazz & lo-fi color.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'fc-dom7', deck: 'Chords', front: 'G Dominant 7 (G7)', back: 'G – B – D – F', desc: 'Contains the tritone B–F that pulls strongly back to C major.', play: { kind: 'chord', midis: [55, 59, 62, 65] } },
  { id: 'fc-min7', deck: 'Chords', front: 'D Minor 7 (Dm7)', back: 'D – F – A – C', desc: 'The classic ii7 chord in C major.', play: { kind: 'chord', midis: [62, 65, 69, 72] } },
  { id: 'fc-maj-scale', deck: 'Scales', front: 'Major Scale step pattern', back: 'W – W – H – W – W – W – H', desc: 'Whole (2 semitones) and Half (1 semitone) steps.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
  { id: 'fc-min-scale', deck: 'Scales', front: 'Natural Minor step pattern', back: 'W – H – W – W – H – W – W', desc: 'Same notes as its relative major, starting on degree 6.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
  { id: 'fc-dorian', deck: 'Scales', front: 'What makes Dorian unique?', back: 'Natural minor with a raised 6th (♮6)', desc: 'Gives minor progressions a cool, hopeful jazz sheen.', play: { kind: 'scale', midis: [62, 64, 65, 67, 69, 71, 72, 74] } },
  { id: 'fc-rel-min', deck: 'Harmony', front: 'Relative minor of C Major', back: 'A Minor', desc: 'Find it by going down 3 semitones (a minor 3rd) from the major root.', play: { kind: 'chord', midis: [57, 60, 64] } },
  { id: 'fc-251', deck: 'Harmony', front: 'ii – V – I in C Major', back: 'Dm7 → G7 → Cmaj7', desc: 'The backbone turnaround of jazz, pop, and R&B.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
  { id: 'fc-1564', deck: 'Harmony', front: 'I – V – vi – IV in C Major', back: 'C → G → Am → F', desc: 'The timeless four-chord pop progression.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'fc-plagal', deck: 'Harmony', front: 'Plagal Cadence (“Amen”)', back: 'IV → I  (F → C)', desc: 'Warm, gentle resolution without dominant tritone tension.', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
  { id: 'fc-deceptive', deck: 'Harmony', front: 'Deceptive Cadence', back: 'V → vi  (G → Am)', desc: 'Subverts the ear’s expectation of landing home on I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
  { id: 'fc-triads-key', deck: 'Harmony', front: 'Diatonic triads in Major key', back: 'I  ii  iii  IV  V  vi  vii°', desc: 'Major: I, IV, V · Minor: ii, iii, vi · Diminished: vii°.', play: { kind: 'chord', midis: [60, 64, 67] } }
];

// =========================================================================
// 2. Theory Lab — WaniKani-style Dependency Graph
//    Intervals -> Triads -> Seventh Chords -> Progressions
// =========================================================================
export const LAB_CURRICULUM = [
  // Intervals (unlock right away)
  { id: 'int-m2', type: 'interval', level: 1, symbol: 'm2', name: 'Minor 2nd', formula: '1 semitone', notes: [60, 61], story: 'The tightest step on the piano. Immediately creates suspense — think of the Jaws theme creeping closer.', play: { kind: 'interval', midis: [60, 61] } },
  { id: 'int-M2', type: 'interval', level: 1, symbol: 'M2', name: 'Major 2nd', formula: '2 semitones', notes: [60, 62], story: 'One whole step — smooth, natural motion between neighboring scale notes.', play: { kind: 'interval', midis: [60, 62] } },
  { id: 'int-m3', type: 'interval', level: 1, symbol: 'm3', name: 'Minor 3rd', formula: '3 semitones', notes: [60, 63], story: 'The emotional core of every minor chord. Wistful, calm, and deeply expressive.', play: { kind: 'interval', midis: [60, 63] } },
  { id: 'int-M3', type: 'interval', level: 1, symbol: 'M3', name: 'Major 3rd', formula: '4 semitones', notes: [60, 64], story: 'Warm sunlight in interval form — defines the bright smile of every major chord.', play: { kind: 'interval', midis: [60, 64] } },
  { id: 'int-P5', type: 'interval', level: 1, symbol: 'P5', name: 'Perfect 5th', formula: '7 semitones', notes: [60, 67], story: 'The pillar of harmony. Strong, hollow, and rock-solid — powers power chords and stability.', play: { kind: 'interval', midis: [60, 67] } },
  { id: 'int-M7', type: 'interval', level: 1, symbol: 'M7', name: 'Major 7th', formula: '11 semitones', notes: [60, 71], story: 'Just one half-step shy of the octave — gives major-7th chords their shimmering nostalgia.', play: { kind: 'interval', midis: [60, 71] } },
  { id: 'int-m7', type: 'interval', level: 1, symbol: 'm7', name: 'Minor 7th', formula: '10 semitones', notes: [60, 70], story: 'Relaxed, soulful, and bluesy. Adds smooth motion without harsh friction.', play: { kind: 'interval', midis: [60, 70] } },
  { id: 'int-TT', type: 'interval', level: 1, symbol: 'TT', name: 'Tritone', formula: '6 semitones', notes: [60, 66], story: 'Splits the octave squarely in half. Creates the magnetic pull inside dominant 7th chords.', play: { kind: 'interval', midis: [60, 66] } },

  // Triads (unlocked by their component intervals!)
  { id: 'ch-maj', type: 'chord', level: 1, symbol: 'C', name: 'Major Triad', formula: '1 – 3 – 5', deps: ['int-M3', 'int-P5'], notes: [60, 64, 67], story: 'Combine the sunny Major 3rd with the solid Perfect 5th on top of your root. Build C–E–G on the piano!', play: { kind: 'chord', midis: [60, 64, 67] } },
  { id: 'ch-min', type: 'chord', level: 1, symbol: 'Cm', name: 'Minor Triad', formula: '1 – ♭3 – 5', deps: ['int-m3', 'int-P5'], notes: [60, 63, 67], story: 'Swap in the wistful Minor 3rd while keeping the stable Perfect 5th. Lower the middle note by one half-step!', play: { kind: 'chord', midis: [60, 63, 67] } },
  { id: 'ch-dim', type: 'chord', level: 2, symbol: 'C°', name: 'Diminished Triad', formula: '1 – ♭3 – ♭5', deps: ['int-m3', 'int-TT'], notes: [60, 63, 66], story: 'Minor 3rd + tense Tritone. Squeezed, dramatic, and eager to resolve upward.', play: { kind: 'chord', midis: [60, 63, 66] } },
  { id: 'ch-sus2', type: 'chord', level: 2, symbol: 'Csus2', name: 'Suspended 2nd', formula: '1 – 2 – 5', deps: ['int-M2', 'int-P5'], notes: [60, 62, 67], story: 'Replace the 3rd with a Major 2nd. Neither happy nor sad — airy and cinematic.', play: { kind: 'chord', midis: [60, 62, 67] } },
  { id: 'ch-aug', type: 'chord', level: 2, symbol: 'C+', name: 'Augmented Triad', formula: '1 – 3 – ♯5', deps: ['int-M3'], notes: [60, 64, 68], story: 'Stack two bright Major 3rds. Dreamy, floating, and symmetrical — wants to expand outward.', play: { kind: 'chord', midis: [60, 64, 68] } },

  // Seventh Chords (unlocked by triads + 7ths)
  { id: 'ch-maj7', type: 'seventh', level: 2, symbol: 'Cmaj7', name: 'Major 7th', formula: '1 – 3 – 5 – 7', deps: ['ch-maj', 'int-M7'], notes: [60, 64, 67, 71], story: 'Take a bright Major Triad and crown it with the dreamy Major 7th (B). Instant lo-fi warmth.', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
  { id: 'ch-min7', type: 'seventh', level: 2, symbol: 'Cm7', name: 'Minor 7th', formula: '1 – ♭3 – 5 – ♭7', deps: ['ch-min', 'int-m7'], notes: [60, 63, 67, 70], story: 'Pair the tender Minor Triad with the relaxed Minor 7th (B♭). Velvet jazz comfort.', play: { kind: 'chord', midis: [60, 63, 67, 70] } },
  { id: 'ch-dom7', type: 'seventh', level: 2, symbol: 'C7', name: 'Dominant 7th', formula: '1 – 3 – 5 – ♭7', deps: ['ch-maj', 'int-m7', 'int-TT'], notes: [60, 64, 67, 70], story: 'Bright Major Triad plus the bluesy Minor 7th creates a hidden tritone between E and B♭ — pulls home to F!', play: { kind: 'chord', midis: [60, 64, 67, 70] } },
  { id: 'ch-hdim7', type: 'seventh', level: 3, symbol: 'Cø7', name: 'Half-Diminished', formula: '1 – ♭3 – ♭5 – ♭7', deps: ['ch-dim', 'int-m7'], notes: [60, 63, 66, 70], story: 'Diminished triad plus a minor 7th. Noir, bittersweet tension — the signature iiø7 in minor keys.', play: { kind: 'chord', midis: [60, 63, 66, 70] } },
  { id: 'ch-dim7', type: 'seventh', level: 3, symbol: 'C°7', name: 'Diminished 7th', formula: '1 – ♭3 – ♭5 – 𝄫7', deps: ['ch-dim', 'int-TT'], notes: [60, 63, 66, 69], story: 'Three stacked minor 3rds split the octave evenly. Maximum suspense — pivots smoothly to four keys!', play: { kind: 'chord', midis: [60, 63, 66, 69] } },

  // Progressions (unlocked by chords!)
  { id: 'pr-145', type: 'progression', level: 3, symbol: 'I–IV–V', name: 'Three-Chord Anthem', formula: 'C → F → G → C', deps: ['ch-maj'], notes: [60, 64, 67], chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], story: 'The bedrock of folk, blues, and rock: home (I), lift (IV), tension (V), and back home.', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } },
  { id: 'pr-1564', type: 'progression', level: 3, symbol: 'I–V–vi–IV', name: 'Axis of Pop', formula: 'C → G → Am → F', deps: ['ch-maj', 'ch-min'], notes: [60, 64, 67], chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], story: 'Balances bright major pillars with the emotional minor vi chord — hundreds of iconic songs.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
  { id: 'pr-251', type: 'progression', level: 3, symbol: 'ii–V–I', name: 'Jazz Turnaround', formula: 'Dm7 → G7 → Cmaj7', deps: ['ch-min7', 'ch-dom7', 'ch-maj7'], notes: [62, 65, 69, 72], chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]], story: 'Smooth falling-fifths voice leading from gentle tension (Dm7) through dominant pull (G7) to lush home (Cmaj7).', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
  { id: 'pr-min251', type: 'progression', level: 3, symbol: 'iiø–V–i', name: 'Minor Turnaround', formula: 'Bm7♭5 → E7 → Am', deps: ['ch-hdim7', 'ch-dom7'], notes: [59, 62, 65, 69], chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]], story: 'The moody minor-key cousin of ii–V–I: dark tension (Bm7♭5) through leading-tone pull (E7) home to Am.', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]] } },
  { id: 'pr-blues', type: 'progression', level: 3, symbol: 'I7–IV7–V7', name: '12-Bar Blues', formula: 'C7 → F7 → G7 → C7', deps: ['ch-dom7'], notes: [60, 64, 67, 70], chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]], story: 'The 12-measure foundation of blues, rock, and jazz — every chord wears a gritty dominant 7th.', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }
];

export const LAB_BY_ID = new Map(LAB_CURRICULUM.map(i => [i.id, i]));

export const LAB_STAGES = [
  { name: 'Locked', short: 'Locked', intervalMs: 0 },
  { name: 'Lesson', short: 'New', intervalMs: 0 },
  { name: 'Apprentice', short: 'App', intervalMs: 4 * 3600000 },
  { name: 'Familiar', short: 'Fam', intervalMs: 24 * 3600000 },
  { name: 'Mastered', short: 'Mast', intervalMs: 7 * 86400000 },
  { name: 'Permanent', short: 'Done', intervalMs: Infinity }
];

// =========================================================================
// 3. Music Theory Roadmap (Foundations -> Intermediate -> Advanced)
// =========================================================================
export const ROADMAP_LEVEL_XP = { L1: 25, L2: 35, L3: 50 };

export const ROADMAP_CHAPTERS = [
  {
    id: 'l1-pitch', level: 'L1', title: 'Pitch, Staff & Clefs',
    items: [
      { id: 'rm-notes', title: 'The 12-note chromatic circle', form: 'C C♯ D D♯ E F F♯ G G♯ A A♯ B', desc: 'Western music repeats the same 12 pitches every octave. Notice there are no black keys between E–F and B–C.', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } },
      { id: 'rm-half-whole', title: 'Half steps & whole steps', form: 'H = 1 semitone · W = 2 semitones', desc: 'The smallest distance between two adjacent piano keys is a half step. Two half steps make a whole step.', play: { kind: 'interval', midis: [60, 61] } },
      { id: 'rm-treble', title: 'Treble clef lines & spaces', form: 'Lines: E G B D F · Spaces: F A C E', desc: 'The treble clef curls around the G line (G4). Middle C sits one ledger line below the staff.', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } },
      { id: 'rm-bass-grand', title: 'Bass clef & Grand Staff', form: 'Lines: G B D F A · Spaces: A C E G', desc: 'The bass clef anchors F3 below Middle C. Together with treble clef it forms the Grand Staff for piano and full scores.', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }
    ]
  },
  {
    id: 'l1-rhythm', level: 'L1', title: 'Rhythm, Pulse & Expression',
    items: [
      { id: 'rm-meters', title: 'Time signatures & groove', form: '4/4 · 3/4 (waltz) · 6/8 (compound)', desc: 'Top number counts beats per bar; bottom number names which note gets one beat.', play: { kind: 'rhythm', pattern: [2, 1, 1, 1], bpm: 100 } },
      { id: 'rm-note-values', title: 'Note values, rests, dots & ties', form: 'Whole (4) · Half (2) · Quarter (1) · Eighth (½)', desc: 'Subdividing beats precisely turns random pitches into musical rhythm. A dot adds half a note’s value.', play: { kind: 'rhythm', pattern: [2, 0, 1, 1, 1, 0, 1, 1], bpm: 100, subdivision: 2 } },
      { id: 'rm-syncopation', title: 'Triplets, syncopation & swing', form: '3-in-2 feel · Offbeat accents', desc: 'Syncopation highlights unexpected offbeats, while swing stretches the first eighth note of each pair.', play: { kind: 'rhythm', pattern: [2, 0, 1, 0, 1, 1, 0, 1], bpm: 108, subdivision: 2 } },
      { id: 'rm-dynamics', title: 'Tempo, dynamics & articulation', form: 'p / mf / f · legato / staccato · BPM', desc: 'How loud, smooth, fast, or detached you play communicates emotion just as strongly as the notes themselves.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69] } }
    ]
  },
  {
    id: 'l1-scales', level: 'L1', title: 'Scales & Intervals',
    items: [
      { id: 'rm-maj-scale', title: 'Major scale formula', form: 'W – W – H – W – W – W – H', desc: 'Playing only white keys from C to C produces the C Major scale.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
      { id: 'rm-min-scale', title: 'Natural minor scale', form: 'W – H – W – W – H – W – W', desc: 'Shares the exact key signature of its relative major starting on degree 6.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } },
      { id: 'rm-pentatonic', title: 'Major & minor pentatonic', form: '5 notes (no half steps)', desc: 'Removing the tense 4th and 7th degrees creates a singable scale that works almost everywhere.', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } },
      { id: 'rm-intervals-core', title: 'Consonant vs. dissonant intervals', form: 'P5 / M3 / m3  vs.  m2 / TT / M7', desc: 'Consonant intervals feel at rest; dissonant intervals create motion that wants to resolve.', play: { kind: 'interval', midis: [60, 67] } }
    ]
  },
  {
    id: 'l1-triads', level: 'L1', title: 'Triads, Keys & Signatures',
    items: [
      { id: 'rm-maj-min-triad', title: 'Major & minor triads', form: '1–3–5  vs.  1–♭3–5', desc: 'One half-step on the middle note transforms bright major into reflective minor.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 63, 67]] } },
      { id: 'rm-aug-dim', title: 'Diminished & augmented triads', form: '1–♭3–♭5 (°)  ·  1–3–♯5 (+)', desc: 'Stacked minor 3rds squeeze inward (diminished); stacked major 3rds float outward (augmented).', play: { kind: 'progression', chords: [[60, 63, 66], [60, 64, 68]] } },
      { id: 'rm-diatonic', title: 'Diatonic chords of a key', form: 'I  ii  iii  IV  V  vi  vii°', desc: 'Build a triad on every degree of C major using only white keys to discover which are major, minor, or diminished.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76]] } },
      { id: 'rm-circle5', title: 'The Circle of Fifths', form: 'C → G → D → A → E → B …', desc: 'Each step clockwise adds one sharp; each step counter-clockwise adds one flat. Neighboring keys share 6 of 7 notes.' },
      { id: 'rm-key-sigs', title: 'Key signatures & transposition', form: '♯ order: F C G D A E B · ♭: B E A D G C F', desc: 'Key signatures bundle sharps/flats once at the start. Transposing shifts the same formula into all 12 keys.', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } },
      { id: 'rm-inversions', title: 'Chord inversions & figured bass', form: 'Root (I) · 1st (I6) · 2nd (I64)', desc: 'Shuffling the bass note creates smoother bass lines and tighter voice leading without changing the chord identity.', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }
    ]
  },
  {
    id: 'l2-sevenths', level: 'L2', title: 'Seventh Chords & Extensions',
    items: [
      { id: 'rm-maj7-min7', title: 'Maj7 & min7 color', form: '1–3–5–7  ·  1–♭3–5–♭7', desc: 'Adding the 7th lifts plain triads into warm, cinematic, or lo-fi harmony.', play: { kind: 'progression', chords: [[60, 64, 67, 71], [62, 65, 69, 72]] } },
      { id: 'rm-dom7', title: 'Dominant 7th & tritone pull', form: '1–3–5–♭7  (G7 → C)', desc: 'The tritone between B and F pulls inward to C and E — the engine of tonal resolution.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
      { id: 'rm-half-dim-dim7', title: 'Half-diminished (ø7) & dim7 (°7)', form: '1–♭3–♭5–♭7  ·  1–♭3–♭5–𝄫7', desc: 'Essential tension chords for minor iiø–V–i turnarounds and dramatic chromatic pivots.', play: { kind: 'progression', chords: [[59, 62, 65, 69], [60, 63, 66, 69]] } },
      { id: 'rm-sus', title: 'Suspended chords (sus2 / sus4)', form: '1–2–5  ·  1–4–5', desc: 'Omitting the 3rd creates an open, airy tension that begs to float into major or minor.', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
      { id: 'rm-add9', title: 'Add9 & 6th chords', form: 'Cadd9 (1–3–5–9) · C6 (1–3–5–6)', desc: 'Subtle sparkle extensions that enrich chords without altering their core function.', play: { kind: 'chord', midis: [60, 64, 67, 74] } }
    ]
  },
  {
    id: 'l2-modes', level: 'L2', title: 'Modes & Minor Systems',
    items: [
      { id: 'rm-dorian', title: 'Dorian mode', form: 'Natural minor + raised 6th', desc: 'Funky, soulful, and hopeful — classic for neo-soul, jazz, and indie grooves.', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } },
      { id: 'rm-mixo', title: 'Mixolydian mode', form: 'Major + flat 7th', desc: 'Relaxed rock and blues major scale built on degree 5 of the parent major.', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } },
      { id: 'rm-lydian', title: 'Lydian mode', form: 'Major + sharp 4th', desc: 'Floating, wonder-filled film-score brightness.', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } },
      { id: 'rm-phrygian-locrian', title: 'Phrygian & Locrian modes', form: 'Phrygian: ♭2 · Locrian: ♭2 & ♭5', desc: 'The two darkest modes — Phrygian adds Spanish/cinematic tension; Locrian destabilizes even the tonic triad.', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72] } },
      { id: 'rm-harm-min', title: 'Harmonic minor', form: 'Minor + raised 7th (V7 → i)', desc: 'Creates a true leading tone so the dominant chord pulls strongly home in minor keys.', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
      { id: 'rm-melodic-min', title: 'Melodic minor scale', form: 'Minor + raised 6th & 7th', desc: 'Smooths out the augmented 2nd leap and unlocks Lydian dominant & altered jazz scales.', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } }
    ]
  },
  {
    id: 'l2-progressions', level: 'L2', title: 'Cadences & Progressions',
    items: [
      { id: 'rm-authentic', title: 'Authentic cadence (V → I)', form: 'G7 → C', desc: 'The strongest, most decisive musical “period” at the end of a phrase.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } },
      { id: 'rm-plagal', title: 'Plagal cadence (IV → I)', form: 'F → C', desc: 'Softer, hymn-like resolution often used as a warm closing tag.', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
      { id: 'rm-deceptive', title: 'Deceptive cadence (V → vi)', form: 'G7 → Am', desc: 'Surprises the listener with a bittersweet twist instead of landing on I.', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
      { id: 'rm-1564', title: 'I – V – vi – IV & vi – IV – I – V', form: 'C → G → Am → F', desc: 'Rotation of the same 4 chords completely shifts where home feels.', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } }
    ]
  },
  {
    id: 'l2-form', level: 'L2', title: 'Form, Phrases & Blues',
    items: [
      { id: 'rm-form', title: 'Phrase structure & song form', form: 'Motif → Phrase → Period · AABA / Verse–Chorus', desc: 'Great melodies balance repetition with contrast using question-and-answer phrases.', play: { kind: 'scale', midis: [60, 62, 64, 67, 64, 62, 60] } },
      { id: 'rm-blues-12', title: 'The 12-bar blues & harmonic rhythm', form: 'I7 (4) · IV7 (2) · I7 (2) · V7–IV7–I7–V7', desc: 'Master the timing of chord changes and dominant-7th blues tension across 12 bars.', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }
    ]
  },
  {
    id: 'l3-jazz', level: 'L3', title: 'Secondary Dominants & Borrowing',
    items: [
      { id: 'rm-sec-dom', title: 'Secondary dominants (V/V, V/vi)', form: 'D7 → G  ·  E7 → Am', desc: 'Temporarily tonicize any diatonic chord by preceding it with its own dominant 7th.', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } },
      { id: 'rm-modal-int', title: 'Modal interchange (borrowed iv)', form: 'C → F → Fm → C', desc: 'Borrowing the minor iv chord from parallel minor creates instant heartache.', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } },
      { id: 'rm-tritone-sub', title: 'Tritone substitution', form: 'Dm7 → D♭7 → Cmaj7', desc: 'Replace G7 with D♭7 — they share the exact same tritone (B–F / C♭–F) for silky chromatic bass.', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } },
      { id: 'rm-b6-b7', title: 'Epic ♭VI – ♭VII – I cadence', form: 'A♭ → B♭ → C', desc: 'Classic heroic video-game and film resolution borrowed from parallel minor.', play: { kind: 'progression', chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] } }
    ]
  },
  {
    id: 'l3-extensions', level: 'L3', title: 'Extensions, Modulation & Symmetry',
    items: [
      { id: 'rm-extensions', title: '9ths, 11ths, 13ths & altered dominants', form: 'Cmaj9 · G7(♭9, ♯11, 13)', desc: 'Upper extensions stack lush color tones above 7th chords — altered dominants maximize pull to tonic.', play: { kind: 'chord', midis: [60, 64, 67, 71, 74] } },
      { id: 'rm-modulation', title: 'Modulation & pivot chords', form: 'Common pivot · Direct · Chromatic', desc: 'Shift the entire tonal center cleanly using a chord shared between old and new keys.', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } },
      { id: 'rm-symmetrical', title: 'Whole-tone, octatonic & harmonic major', form: 'W–W–W… · W–H–W–H… · ♭6 major', desc: 'Symmetrical pitch sets dissolve tonal gravity for impressionist, jazz, and film textures.', play: { kind: 'scale', midis: [60, 62, 64, 66, 68, 70, 72] } }
    ]
  },
  {
    id: 'l3-voice', level: 'L3', title: 'Counterpoint, Voice Leading & Odd Meter',
    items: [
      { id: 'rm-counterpoint', title: 'Counterpoint & voice motion', form: 'Contrary · Oblique · Similar · Parallel', desc: 'Keep independent melodies clear by favoring contrary motion and smooth stepwise lines.', play: { kind: 'progression', chords: [[60, 67], [62, 65], [64, 64], [60, 67]] } },
      { id: 'rm-guide-tones', title: 'Guide-tone voice leading (3rds & 7ths)', form: 'Stepwise F → E, C → B', desc: 'Connecting only the 3rd and 7th of each chord smoothly keeps progressions glued together.' },
      { id: 'rm-slash', title: 'Slash chords & pedal bass', form: 'C/E  ·  F/G  ·  Dm/C', desc: 'Keeping a bass note stationary or moving stepwise under shifting chords adds cinematic depth.', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71], [60, 64, 67]] } },
      { id: 'rm-dim-pass', title: 'Passing diminished chords', form: 'C → C♯°7 → Dm7', desc: 'Bridges whole steps smoothly with rising chromatic bass tension.', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } },
      { id: 'rm-quartal', title: 'Quartal harmony & open voicings', form: 'Stacked 4ths: D–G–C–F', desc: 'Replaces stacked 3rds with airy 4ths for modern spacious jazz piano textures.', play: { kind: 'chord', midis: [62, 67, 72, 77] } },
      { id: 'rm-odd-meters', title: 'Odd meters & polyrhythms', form: '5/4 (3+2) · 7/8 (2+2+3) · 3 against 2', desc: 'Grouping asymmetric pulses and layering cross-rhythms creates hypnotic, driving grooves.', play: { kind: 'rhythm', pattern: [2, 1, 1, 2, 1], bpm: 120 } }
    ]
  }
];

export const ALL_ROADMAP_ITEMS = ROADMAP_CHAPTERS.flatMap(ch =>
  ch.items.map(item => ({ ...item, level: ch.level, chapterId: ch.id }))
);
export const ROADMAP_BY_ID = new Map(ALL_ROADMAP_ITEMS.map(i => [i.id, i]));
```

### `js/ear.js`

```javascript
/**
 * Sonata — Ear Training Studio (6 science-backed modes)
 * 1. Intervals (all 12, m2..P8) + Melodic / Harmonic toggle
 * 2. Degrees (functional audiation over a tonic drone)
 * 3. Chords (triads, 7ths, ø7, °7, sus4)
 * 4. Scales & Modes (parallel comparison)
 * 5. Progressions (I–IV–V, ii–V–I, I–V–vi–IV, cadences)
 * 6. Rhythm (meter & odd-meter ear quiz + interactive Tap Tempo / Pulse Pad)
 */

import {
  INTERVALS, CHORD_TYPES, SCALES, SCALE_DEGREES,
  buildInterval, buildChord, buildScale, midiToNoteName, transposeMidis
} from './theory.js';
import { playInterval, playChord, playScale, playProgression, playScaleDegree, playRhythm, playClick, stopAllAudio } from './audio.js';
import { getState, saveState, showToast } from './store.js';

let category = 'intervals'; // 'intervals' | 'degrees' | 'chords' | 'scales' | 'progressions' | 'rhythm'
let melodic = true;
let allKeys = false; // false = Key of C anchor, true = random across all 12 keys
let question = null;
let answered = null;
let options = [];

// Rhythm Tap Pad state
let tapTimes = [];
let tapBpm = null;

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const PROGRESSIONS = [
  { id: '1451', name: 'I – IV – V – I', hint: 'Classic home → away → tension → home', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] },
  { id: '1564', name: 'I – V – vi – IV', hint: 'Four-chord pop anthem progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] },
  { id: '251', name: 'ii – V – I', hint: 'Smooth jazz turnaround (Dm7 → G7 → Cmaj7)', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] },
  { id: 'plagal', name: 'IV – I (Plagal)', hint: 'Warm “Amen” cadence without dominant tritone', chords: [[53, 57, 60], [60, 64, 67]] },
  { id: 'deceptive', name: 'V – vi (Deceptive)', hint: 'Surprise bittersweet detour from I', chords: [[55, 59, 62, 65], [57, 60, 64]] },
  { id: 'epic', name: '♭VI – ♭VII – I', hint: 'Heroic borrowed major cadence', chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] }
];

const METERS = [
  { id: '4/4', name: '4/4 (Common)', hint: 'ONE–two–three–four', pattern: [2, 1, 1, 1, 2, 1, 1, 1], bpm: 108, subdivision: 1 },
  { id: '3/4', name: '3/4 (Waltz)', hint: 'ONE–two–three swaying feel', pattern: [2, 1, 1, 2, 1, 1], bpm: 112, subdivision: 1 },
  { id: '6/8', name: '6/8 (Compound)', hint: 'ONE-two-three, FOUR-two-three', pattern: [2, 1, 1, 2, 1, 1], bpm: 104, subdivision: 2 },
  { id: '5/4', name: '5/4 (3 + 2)', hint: 'Take Five asymmetric groove', pattern: [2, 1, 1, 2, 1], bpm: 118, subdivision: 1 },
  { id: '7/8', name: '7/8 (2 + 2 + 3)', hint: 'Driving odd-meter grouping', pattern: [2, 1, 2, 1, 2, 1, 1], bpm: 128, subdivision: 2 }
];

function getRootMidi() {
  return allKeys ? pick([55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66]) : 60;
}

function nextQuestion() {
  stopAllAudio();
  const rootMidi = getRootMidi();

  if (category === 'intervals') {
    const pool = INTERVALS; // all 12 intervals (m2..P8)!
    const target = pick(pool);
    const midis = buildInterval(rootMidi, target.id);
    options = pool.map(i => ({ id: i.id, name: i.name }));
    question = {
      id: target.id,
      label: target.name,
      hint: `${target.feel} · ${target.song}`,
      rootMidi,
      play: () => playInterval(midis, { melodic })
    };
  } else if (category === 'degrees') {
    const target = pick(SCALE_DEGREES);
    options = SCALE_DEGREES.map(d => ({ id: d.id, name: d.label }));
    question = {
      id: target.id,
      label: `${target.label} in ${midiToNoteName(rootMidi)}`,
      hint: target.feel,
      rootMidi,
      play: () => playScaleDegree(rootMidi, target.semitones)
    };
  } else if (category === 'chords') {
    const pool = CHORD_TYPES.filter(c => ['maj', 'min', 'dim', 'aug', 'sus4', 'maj7', 'min7', '7', 'm7b5', 'dim7'].includes(c.id));
    const target = pick(pool);
    const midis = buildChord(rootMidi, target.id);
    options = pool.map(c => ({ id: c.id, name: c.name }));
    question = {
      id: target.id,
      label: `${midiToNoteName(rootMidi)} ${target.name}`,
      hint: target.feel,
      rootMidi,
      play: () => playChord(midis)
    };
  } else if (category === 'scales') {
    const pool = SCALES.filter(s => ['major', 'minor', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'harmonic', 'melodic'].includes(s.id));
    const target = pick(pool);
    const midis = buildScale(rootMidi, target.id);
    options = pool.map(s => ({ id: s.id, name: s.name.replace(' Mode', '') }));
    question = {
      id: target.id,
      label: `${midiToNoteName(rootMidi)} ${target.name}`,
      hint: target.feel,
      rootMidi,
      play: () => playScale(midis, { step: 0.2 })
    };
  } else if (category === 'progressions') {
    const shift = rootMidi - 60;
    const target = pick(PROGRESSIONS);
    const chords = target.chords.map(c => transposeMidis(c, shift));
    options = PROGRESSIONS.map(p => ({ id: p.id, name: p.name }));
    question = {
      id: target.id,
      label: `${target.name} (in ${midiToNoteName(rootMidi)})`,
      hint: target.hint,
      rootMidi,
      play: () => playProgression(chords, { beat: 0.78 })
    };
  } else {
    const target = pick(METERS);
    options = METERS.map(m => ({ id: m.id, name: m.name }));
    question = {
      id: target.id,
      label: target.name,
      hint: target.hint,
      rootMidi: null,
      play: () => playRhythm(target.pattern, { bpm: target.bpm, subdivision: target.subdivision })
    };
  }
  answered = null;
}

const CAT_LABELS = [
  ['intervals', 'Intervals'],
  ['degrees', 'Degrees'],
  ['chords', 'Chords'],
  ['scales', 'Scales'],
  ['progressions', 'Harmony'],
  ['rhythm', 'Rhythm']
];

export function renderEar() {
  const root = document.getElementById('view-ear');
  if (!root) return;
  if (!question) nextQuestion();

  const stats = getState().earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
  const acc = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
  const playWord = category === 'degrees' ? 'degree + drone'
    : (category === 'rhythm' ? 'groove'
      : (category === 'progressions' ? 'progression' : category.slice(0, -1)));

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Ear Training</h2>
        <p>Train functional audiation, harmony, and rhythm. Every right answer earns +12 XP.</p>
      </div>
    </div>

    <div class="ear-stats-strip">
      <div class="stat-pill"><strong>${acc}%</strong> Accuracy</div>
      <div class="stat-pill"><strong>${stats.streak}</strong> Streak</div>
      <div class="stat-pill"><strong>${stats.correct}</strong> Right</div>
    </div>

    <div class="ear-modes-scroll" role="tablist">
      <div class="segmented-bar is-ear-modes">
        ${CAT_LABELS.map(([id, label]) => `<button type="button" class="seg-btn ${category === id ? 'active' : ''}" data-ear-cat="${id}">${label}</button>`).join('')}
      </div>
    </div>

    <div class="ear-controls-row">
      ${category !== 'rhythm' ? `
        <button type="button" class="pill-toggle ${allKeys ? 'is-on' : ''}" id="btn-ear-keys">
          ${allKeys ? 'Key: All 12 Keys' : 'Key: C Anchor'}
        </button>
      ` : ''}
      ${category === 'intervals' ? `
        <button type="button" class="pill-toggle ${!melodic ? 'is-on' : ''}" id="btn-ear-melodic">
          ${melodic ? 'Melodic (step)' : 'Harmonic (together)'}
        </button>
      ` : ''}
      ${category === 'degrees' ? `<span class="ear-helper-note">Plays tonic drone first</span>` : ''}
    </div>

    <article class="ear-card">
      <button type="button" class="ear-play-btn" id="btn-ear-play">
        <span class="ear-play-icon">♪</span>
        <span>Play ${playWord}</span>
      </button>
      <p class="ear-prompt">
        ${category === 'degrees'
          ? `Listen to the home tone (${midiToNoteName(question.rootMidi)}) and feel which scale degree pulls against it.`
          : 'Listen carefully and choose what you heard.'}
      </p>

      <div class="ear-options-grid ${options.length >= 10 ? 'is-dense' : ''}">
        ${options.map(opt => {
          let cls = '';
          if (answered) {
            if (opt.id === question.id) cls = 'is-correct';
            else if (opt.id === answered) cls = 'is-wrong';
          }
          return `<button type="button" class="ear-opt-btn ${cls}" data-ear-opt="${opt.id}" ${answered ? 'disabled' : ''}>${opt.name}</button>`;
        }).join('')}
      </div>

      ${answered ? `
        <div class="feedback-bar is-${answered === question.id ? 'correct' : 'wrong'}">
          <span>${answered === question.id ? `Correct — ${question.label}` : `That was ${question.label}`} <small>· ${question.hint}</small></span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-ear-next">Next →</button>
        </div>
      ` : ''}

      ${category === 'rhythm' ? `
        <div class="tap-pad-wrap">
          <div class="tap-pad-meta">
            <strong>Tap the pulse</strong>
            <span id="tap-bpm-label">${tapBpm ? `${tapBpm} BPM` : 'Tap 3+ times to measure tempo'}</span>
          </div>
          <button type="button" class="tap-pad-btn" id="btn-tap-pad">TAP BEAT</button>
        </div>
      ` : ''}
    </article>
  `;

  root.querySelectorAll('[data-ear-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      category = btn.getAttribute('data-ear-cat');
      tapTimes = [];
      tapBpm = null;
      nextQuestion();
      renderEar();
      question.play();
    });
  });

  root.querySelector('#btn-ear-keys')?.addEventListener('click', () => {
    allKeys = !allKeys;
    nextQuestion();
    renderEar();
    question.play();
  });

  root.querySelector('#btn-ear-melodic')?.addEventListener('click', () => {
    melodic = !melodic;
    renderEar();
    question?.play();
  });

  root.querySelector('#btn-ear-play')?.addEventListener('click', () => question?.play());
  root.querySelector('#btn-ear-next')?.addEventListener('click', () => {
    nextQuestion();
    renderEar();
    question.play();
  });

  root.querySelector('#btn-tap-pad')?.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    playClick({ accent: tapTimes.length % 4 === 0, volume: 0.55 });
    const now = performance.now();
    if (tapTimes.length && now - tapTimes[tapTimes.length - 1] > 2200) tapTimes = [];
    tapTimes.push(now);
    if (tapTimes.length > 8) tapTimes.shift();
    if (tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < tapTimes.length; i++) sum += tapTimes[i] - tapTimes[i - 1];
      const avgMs = sum / (tapTimes.length - 1);
      tapBpm = Math.round(60000 / Math.max(150, avgMs));
      const lbl = root.querySelector('#tap-bpm-label');
      if (lbl) lbl.textContent = `${tapBpm} BPM`;
    }
    const pad = root.querySelector('#btn-tap-pad');
    pad?.classList.add('is-hit');
    setTimeout(() => pad?.classList.remove('is-hit'), 110);
  });

  root.querySelectorAll('[data-ear-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const choice = btn.getAttribute('data-ear-opt');
      answered = choice;
      const st = getState();
      st.earStats = st.earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
      st.earStats.total++;
      if (choice === question.id) {
        st.earStats.correct++;
        st.earStats.streak++;
        st.earStats.bestStreak = Math.max(st.earStats.bestStreak || 0, st.earStats.streak);
        showToast('+12 XP · Nice ear!', 'success');
      } else {
        st.earStats.streak = 0;
      }
      saveState();
      renderEar();
    });
  });
}
```

### `js/fsrs.js`

```javascript
/**
 * Sonata — Compact FSRS-inspired Spaced Repetition Scheduler
 */

const DAY_MS = 86400000;

export function createDefaultStats() {
  return { state: 0, stability: 0, difficulty: 5, reps: 0, lapses: 0, interval: 0, lastReview: 0, nextReview: 0 };
}

export function isCardNew(card) {
  return !card.stats || card.stats.state === 0;
}

export function isCardDue(card, now = Date.now()) {
  if (isCardNew(card)) return true;
  return (card.stats.nextReview || 0) <= now;
}

/**
 * Schedules a card given rating: 1=Again, 2=Hard, 3=Good, 4=Easy.
 */
export function scheduleCard(card, rating = 3, now = Date.now()) {
  const prev = card.stats ? { ...card.stats } : createDefaultStats();
  let { state, stability, difficulty, reps, lapses } = prev;

  if (rating === 1) {
    lapses += 1;
    state = 3; // Relearning
    stability = Math.max(0.4, stability ? stability * 0.45 : 0.4);
    difficulty = Math.min(10, difficulty + 0.8);
    return { state, stability, difficulty, reps, lapses, interval: 0, lastReview: now, nextReview: now + 600000 };
  }

  reps += 1;
  if (state === 0 || state === 3) {
    stability = rating === 2 ? 1.0 : (rating === 3 ? 2.5 : 5.0);
    difficulty = Math.max(1, Math.min(10, difficulty + (rating === 2 ? 0.3 : rating === 4 ? -0.4 : 0)));
    state = 2;
  } else {
    const mult = rating === 2 ? 1.25 : (rating === 3 ? 2.15 : 3.0);
    stability = Math.max(1, Math.round(stability * mult * 10) / 10);
    difficulty = Math.max(1, Math.min(10, difficulty + (rating === 2 ? 0.25 : rating === 4 ? -0.35 : -0.05)));
  }

  const intervalDays = Math.max(1, Math.round(stability));
  return {
    state,
    stability,
    difficulty,
    reps,
    lapses,
    interval: intervalDays,
    lastReview: now,
    nextReview: now + intervalDays * DAY_MS
  };
}

export function formatIntervalLabel(card, rating) {
  const next = scheduleCard(card, rating);
  if (next.interval === 0) return '<10m';
  if (next.interval < 30) return `${next.interval}d`;
  const mo = Math.round(next.interval / 30);
  return `${mo}mo`;
}
```

### `js/lab.js`

```javascript
/**
 * Sonata — Interactive Theory Lab (WaniKani-style dependency unlocks)
 * Intervals -> Triads -> Seventh Chords -> Progressions
 * Includes playable piano lessons & interactive "Build it on the piano" quizzes!
 */

import { getState, saveState, showToast } from './store.js';
import { LAB_CURRICULUM, LAB_BY_ID, LAB_STAGES } from './data.js';
import { samePitchClassSet, formatMidiList } from './theory.js';
import { renderPiano } from './piano.js';
import { renderStaffSVG } from './staff.js';
import { playItemAudio } from './study.js';

let mode = 'grid'; // 'grid' | 'lesson' | 'quiz'
let activeItem = null;
let selectedKeys = new Set();
let quizResult = null; // null | 'correct' | 'wrong'

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

export function isUnlocked(item, prog = getState().labProgress) {
  const deps = item.deps || [];
  if (!deps.length) return true;
  return deps.every(id => (prog?.[id]?.stage || 0) >= 2);
}

export function getStage(item, prog = getState().labProgress) {
  const rec = prog?.[item.id];
  if (rec && rec.stage >= 2) return rec.stage;
  return isUnlocked(item, prog) ? 1 : 0;
}

function advanceLab(item) {
  const state = getState();
  const prev = state.labProgress[item.id] || { stage: 1, streak: 0 };
  const nextStage = Math.min(5, Math.max(2, prev.stage + 1));
  state.labProgress[item.id] = {
    stage: nextStage,
    streak: (prev.streak || 0) + 1,
    nextReview: Date.now() + (LAB_STAGES[nextStage]?.intervalMs || 0)
  };
  saveState();
  return nextStage;
}

export function renderLab() {
  const root = document.getElementById('view-lab');
  if (!root) return;
  const state = getState();
  const prog = state.labProgress || {};

  if (mode === 'lesson' && activeItem) {
    const item = activeItem;
    const depsHtml = (item.deps || []).map(id => {
      const d = LAB_BY_ID.get(id);
      return d ? `<span class="lab-chip type-${d.type}"><strong>${esc(d.symbol)}</strong> ${esc(d.name)}</span>` : '';
    }).join('<span class="lab-plus">+</span>');

    root.innerHTML = `
      <div class="lab-session">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-lab-back">← Theory Lab</button>
          <span class="pill-tag is-soft">Level ${item.level}</span>
        </div>

        <div class="lab-banner type-${item.type}">
          <span class="lab-banner-type">${item.type}</span>
          <div class="lab-banner-sym">${esc(item.symbol)}</div>
          <div class="lab-banner-name">${esc(item.name)}</div>
          <div class="lab-banner-formula">${esc(item.formula)}</div>
        </div>

        <div class="lab-card-body">
          ${depsHtml ? `<div class="lab-deps"><span class="lab-deps-label">Built from</span><div>${depsHtml}</div></div>` : ''}
          <p class="lab-story">${esc(item.story)}</p>

          <div class="lab-audio-row">
            <button type="button" class="btn btn-secondary" id="btn-lab-play">♪ Hear ${esc(item.name)}</button>
            ${item.notes ? `<span class="lab-notes-label">${formatMidiList(item.notes)}</span>` : ''}
          </div>

          ${item.notes && item.type !== 'progression' ? `
            <div class="lab-visuals">
              <div class="lab-staff">${renderStaffSVG(item.notes, { stacked: item.type !== 'interval', width: 250, height: 108 })}</div>
              <div id="lab-piano-mount"></div>
            </div>
          ` : ''}

          <div class="lab-lesson-actions">
            <button type="button" class="btn btn-primary btn-cta-full" id="btn-lab-quiz">
              ${item.type === 'progression' ? 'Complete Lesson →' : 'Try on Piano →'}
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-lab-back')?.addEventListener('click', () => { mode = 'grid'; renderLab(); });
    root.querySelector('#btn-lab-play')?.addEventListener('click', () => playItemAudio(item.play));
    root.querySelector('#btn-lab-quiz')?.addEventListener('click', () => {
      if (item.type === 'progression') {
        advanceLab(item);
        playItemAudio(item.play);
        showToast(`Mastered ${item.symbol}! +25 XP`, 'success');
        mode = 'grid';
        renderLab();
      } else {
        selectedKeys = new Set();
        quizResult = null;
        mode = 'quiz';
        renderLab();
        playItemAudio(item.play);
      }
    });

    const mount = root.querySelector('#lab-piano-mount');
    if (mount && item.notes) {
      const octaves = Math.max(...item.notes) < 72 ? 1 : 2;
      renderPiano(mount, { startMidi: 60, octaves, highlights: item.notes, rootMidi: item.notes[0] });
    }
    return;
  }

  if (mode === 'quiz' && activeItem) {
    const item = activeItem;
    const picked = [...selectedKeys].sort((a, b) => a - b);

    root.innerHTML = `
      <div class="lab-session">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-lab-back">← Lesson</button>
          <span class="pill-tag is-soft">Build it</span>
        </div>

        <div class="lab-banner type-${item.type} is-compact">
          <div class="lab-banner-sym">${esc(item.symbol)}</div>
          <div class="lab-banner-name">${esc(item.name)} · ${esc(item.formula)}</div>
        </div>

        <div class="lab-card-body">
          <p class="lab-story">Tap the <strong>${item.notes.length}</strong> notes of <strong>${esc(item.name)}</strong> on the piano (root <strong>C</strong>).</p>

          <div id="lab-quiz-piano"></div>

          <div class="lab-selected-row">
            <span>Selected: <strong>${picked.length ? formatMidiList(picked) : 'none yet'}</strong></span>
            <button type="button" class="btn-text" id="btn-lab-clear">Clear</button>
          </div>

          ${quizResult ? `
            <div class="feedback-bar is-${quizResult}">
              ${quizResult === 'correct' ? `Spot on! ${formatMidiList(item.notes)} — +25 XP` : `Not quite. Try ${formatMidiList(item.notes)}.`}
            </div>
          ` : ''}

          <div class="lab-quiz-actions">
            <button type="button" class="btn btn-secondary" id="btn-lab-hear">♪ Hear target</button>
            <button type="button" class="btn btn-primary" id="btn-lab-check">
              ${quizResult === 'correct' ? 'Back to Lab →' : 'Check notes'}
            </button>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#btn-lab-back')?.addEventListener('click', () => { mode = 'lesson'; renderLab(); });
    root.querySelector('#btn-lab-hear')?.addEventListener('click', () => playItemAudio(item.play));
    root.querySelector('#btn-lab-clear')?.addEventListener('click', () => { selectedKeys.clear(); quizResult = null; renderLab(); });
    root.querySelector('#btn-lab-check')?.addEventListener('click', () => {
      if (quizResult === 'correct') {
        mode = 'grid';
        renderLab();
        return;
      }
      if (samePitchClassSet([...selectedKeys], item.notes)) {
        quizResult = 'correct';
        advanceLab(item);
        playItemAudio(item.play);
        showToast(`Unlocked next stage! ${item.symbol} +25 XP`, 'success');
      } else {
        quizResult = 'wrong';
      }
      renderLab();
    });

    const mount = root.querySelector('#lab-quiz-piano');
    if (mount) {
      const octaves = Math.max(...item.notes) < 72 ? 1 : 2;
      renderPiano(mount, {
        startMidi: 60,
        octaves,
        interactive: true,
        selected: selectedKeys,
        rootMidi: 60,
        onKeyPress: () => {
          const row = root.querySelector('.lab-selected-row strong');
          const arr = [...selectedKeys].sort((a, b) => a - b);
          if (row) row.textContent = arr.length ? formatMidiList(arr) : 'none yet';
        }
      });
    }
    return;
  }

  // Grid Roadmap Dashboard
  const groups = [
    { type: 'interval', title: 'Intervals', sub: 'Learn these first — building blocks of all chords' },
    { type: 'chord', title: 'Triads', sub: 'Unlocked by combining learned intervals' },
    { type: 'seventh', title: 'Seventh Chords', sub: 'Rich 4-note colors unlocked by triads & 7ths' },
    { type: 'progression', title: 'Progressions', sub: 'Iconic harmonic journeys' }
  ];

  const learnedCount = LAB_CURRICULUM.filter(i => getStage(i, prog) >= 2).length;

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Theory Lab</h2>
        <p>Master intervals first to unlock triads, seventh chords, and progressions — then build them on the piano.</p>
      </div>
      <span class="pill-tag">${learnedCount} / ${LAB_CURRICULUM.length} learned</span>
    </div>

    ${groups.map(g => {
      const items = LAB_CURRICULUM.filter(i => i.type === g.type);
      return `
        <section class="lab-group">
          <div class="lab-group-head">
            <span class="type-dot type-${g.type}"></span>
            <h3>${g.title}</h3>
            <span>${g.sub}</span>
          </div>
          <div class="lab-grid">
            ${items.map(item => {
              const st = getStage(item, prog);
              const locked = st === 0;
              return `
                <button type="button" class="lab-tile type-${item.type} ${locked ? 'is-locked' : (st >= 2 ? 'is-learned' : 'is-ready')}" data-lab-id="${esc(item.id)}">
                  <span class="lab-tile-badge">${esc(LAB_STAGES[st].short)}</span>
                  <span class="lab-tile-sym">${esc(item.symbol)}</span>
                  <span class="lab-tile-name">${esc(locked ? 'Locked' : item.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('')}
  `;

  root.querySelectorAll('[data-lab-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = LAB_BY_ID.get(btn.getAttribute('data-lab-id'));
      if (!item) return;
      if (!isUnlocked(item, prog)) {
        const missing = (item.deps || [])
          .filter(id => (prog[id]?.stage || 0) < 2)
          .map(id => LAB_BY_ID.get(id)?.name)
          .filter(Boolean)
          .join(', ');
        showToast(`Learn first: ${missing}`, 'info');
        return;
      }
      activeItem = item;
      mode = 'lesson';
      renderLab();
      playItemAudio(item.play);
    });
  });
}
```

### `js/lessons-l1.js`

```javascript
/**
 * Sonata — Foundations (L1) Interactive Lessons (18 handcrafted lessons)
 */

export const LESSONS_L1 = {
  'rm-notes': {
    duration: '3 min',
    slides: [
      {
        title: 'There are only 12 notes in music',
        body: 'Everything you have ever heard — classical symphonies, lo-fi beats, rock anthems — is built from just <strong>12 repeating pitches</strong>. On the piano, they are the <strong>7 white keys</strong> (A–G) plus the <strong>5 black keys</strong> sitting in groups of 2 and 3.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 62, 64, 65, 67, 69, 71], rootMidi: 60 },
        audio: [{ label: '♪ Hear all 12 notes', play: { kind: 'scale', midis: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72] } }],
        tip: 'Notice the black-key gaps: there is NO black key between <strong>E–F</strong> or <strong>B–C</strong>. That’s how you always find C instantly — look directly left of any group of 2 black keys.'
      },
      {
        title: 'Sharps (♯) and Flats (♭)',
        body: 'Each black key has two names depending on which neighbor you moved from. Moving <strong>up</strong> one key adds a sharp (♯). Moving <strong>down</strong> one key adds a flat (♭). So <strong>C♯</strong> and <strong>D♭</strong> are the exact same physical key!',
        piano: { startMidi: 60, octaves: 1, highlights: [61, 63, 66, 68, 70], rootMidi: 60 },
        audio: [
          { label: '♪ C', play: { kind: 'interval', midis: [60] } },
          { label: '♪ C♯ / D♭', play: { kind: 'interval', midis: [61] } },
          { label: '♪ D', play: { kind: 'interval', midis: [62] } }
        ]
      },
      {
        title: 'Octaves: the same note, higher',
        body: 'When you climb all 12 keys, you land back on the same letter — an <strong>octave</strong> higher (double the frequency). Both keys are called C, and together they sound perfectly blended.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 72], rootMidi: 60 },
        audio: [{ label: '♪ Hear C4 + C5 octave', play: { kind: 'interval', midis: [60, 72] } }],
        staff: { midis: [60, 72], stacked: false }
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two white-key pairs have NO black key between them?',
          options: ['C–D and F–G', 'E–F and B–C', 'D–E and A–B', 'G–A and B–C'],
          answer: 1,
          explain: 'Correct! E–F and B–C are natural half-steps with no black key in between.'
        }
      }
    ]
  },

  'rm-half-whole': {
    duration: '2 min',
    slides: [
      {
        title: 'Measuring distance in steps',
        body: 'Think of the piano like a staircase where <em>every single key</em> (white or black) is one stair. Moving to the very next key is a <strong>Half Step (H / 1 semitone)</strong>. Skipping one key is a <strong>Whole Step (W / 2 semitones)</strong>.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 61, 62], rootMidi: 60 },
        audio: [
          { label: '♪ Half step (C → C♯)', play: { kind: 'interval', midis: [60, 61] } },
          { label: '♪ Whole step (C → D)', play: { kind: 'interval', midis: [60, 62] } }
        ]
      },
      {
        title: 'Half steps between white keys',
        body: 'Because there is no black key between E–F and B–C, stepping directly from E to F (or B to C) is only a <strong>half step</strong>, even though both keys are white!',
        piano: { startMidi: 60, octaves: 1, highlights: [64, 65, 71], rootMidi: 64 },
        audio: [{ label: '♪ E → F (half step)', play: { kind: 'interval', midis: [64, 65] } }]
      },
      {
        title: 'Quick check',
        pianoQuiz: {
          prompt: 'Tap <strong>C</strong> and the note <strong>one whole step (2 keys) above C</strong>.',
          target: [60, 62],
          explain: 'C → D skips C♯, so it is exactly one whole step (2 semitones).'
        }
      }
    ]
  },

  'rm-treble': {
    duration: '3 min',
    slides: [
      {
        title: 'Reading the Treble Staff',
        body: 'The staff has <strong>5 lines and 4 spaces</strong>. Each line or space moves up one white-key letter (C–D–E–F–G–A–B). The treble clef (𝄞) curls around the second line from the bottom, marking it as <strong>G</strong>.',
        staff: { midis: [64, 67, 71, 74, 77], stacked: false },
        audio: [{ label: '♪ Lines: E – G – B – D – F', play: { kind: 'scale', midis: [64, 67, 71, 74, 77] } }],
        tip: 'Memory trick — Lines (bottom to top): <strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine.'
      },
      {
        title: 'Spaces spell F – A – C – E',
        body: 'The four spaces sitting between the lines spell a single easy word from bottom to top: <strong>F – A – C – E</strong>. And Middle C (C4) sits on its own little <strong>ledger line</strong> just below the bottom line.',
        staff: { midis: [60, 65, 69, 72, 76], stacked: false },
        audio: [{ label: '♪ Middle C + F A C E', play: { kind: 'scale', midis: [60, 65, 69, 72, 76] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What word do the 4 spaces of the treble clef spell (bottom to top)?',
          options: ['CAFE', 'FACE', 'EGBD', 'BEAD'],
          answer: 1,
          explain: 'From bottom to top, the treble spaces spell F – A – C – E.'
        }
      }
    ]
  },

  'rm-bass-grand': {
    duration: '3 min',
    slides: [
      {
        title: 'The Bass Clef (𝄢) for low notes',
        body: 'The treble clef covers higher melodies, while the <strong>bass clef</strong> covers basslines, cellos, and left-hand piano chords. Its two dots hug the fourth line from the bottom — marking it as <strong>F3</strong>.',
        staff: { midis: [43, 47, 50, 53, 57], stacked: false, clef: 'bass' },
        audio: [{ label: '♪ Bass lines: G – B – D – F – A', play: { kind: 'scale', midis: [43, 47, 50, 53, 57] } }],
        tip: 'Memory tricks — Lines: <strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways · Spaces: <strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass.'
      },
      {
        title: 'Joining both: The Grand Staff',
        body: 'Piano and full scores link the treble and bass staves together into the <strong>Grand Staff</strong>. <strong>Middle C (C4)</strong> sits neatly on the invisible bridge right between the two staves — one ledger line below treble, or one ledger line above bass!',
        staff: { midis: [48, 55, 60, 64, 67], stacked: true, clef: 'grand' },
        audio: [{ label: '♪ C3 + G3 + C4 + E4 + G4', play: { kind: 'chord', midis: [48, 55, 60, 64, 67] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note do the two dots of the bass clef wrap around?',
          options: ['G3', 'F3', 'Middle C (C4)', 'D3'],
          answer: 1,
          explain: 'The bass clef is also called the F clef because its two dots surround the F3 line.'
        }
      }
    ]
  },

  'rm-meters': {
    duration: '2 min',
    slides: [
      {
        title: 'Time signatures count the pulse',
        body: 'A time signature stacks two numbers. The <strong>top number</strong> tells you how many beats fit in one measure. The <strong>bottom number</strong> tells you which note value gets one beat (4 = quarter note, 8 = eighth note).',
        tip: '<strong>4/4</strong> = 1–2–3–4 (pop, rock, hip-hop). <strong>3/4</strong> = 1–2–3 (waltz feel). <strong>6/8</strong> = ONE-two-three, FOUR-two-three (rolling ballad sway).'
      },
      {
        title: 'Strong vs. weak beats',
        body: 'Beat 1 is almost always the strongest anchor. In 4/4, beat 3 gets a gentle secondary accent while beats 2 and 4 are the classic <strong>backbeat</strong> where snares and claps usually land.',
        audio: [
          { label: '♪ 4/4 pulse', play: { kind: 'rhythm', pattern: [2, 1, 1, 1], bpm: 100 } },
          { label: '♪ 3/4 waltz pulse', play: { kind: 'rhythm', pattern: [2, 1, 1], bpm: 104 } },
          { label: '♪ 6/8 rolling pulse', play: { kind: 'rhythm', pattern: [2, 1, 1, 2, 1, 1], bpm: 108, subdivision: 2 } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which time signature gives music a classic 1–2–3 waltz sway?',
          options: ['4/4', '3/4', '2/2', '5/4'],
          answer: 1,
          explain: '3/4 groups beats into threes: ONE–two–three, ONE–two–three.'
        }
      }
    ]
  },

  'rm-note-values': {
    duration: '3 min',
    slides: [
      {
        title: 'Splitting time in half',
        body: 'In 4/4 time: a <strong>Whole note</strong> lasts 4 beats, a <strong>Half note</strong> lasts 2 beats, a <strong>Quarter note</strong> lasts 1 beat, an <strong>Eighth note</strong> lasts ½ beat, and a <strong>Sixteenth note</strong> lasts ¼ beat. Every symbol has a matching <strong>rest</strong> for silence.',
        audio: [
          { label: '♪ Quarter pulse (1–2–3–4)', play: { kind: 'rhythm', pattern: [2, 1, 1, 1], bpm: 96 } },
          { label: '♪ Eighth notes (1 & 2 & 3 & 4 &)', play: { kind: 'rhythm', pattern: [2, 1, 1, 1, 1, 1, 1, 1], bpm: 96, subdivision: 2 } }
        ]
      },
      {
        title: 'Dots & Ties stretch notes',
        body: 'A <strong>dot</strong> placed after a note adds <em>half</em> of its own value (a dotted half = 2 + 1 = <strong>3 beats</strong>). A <strong>tie</strong> glues two notes of the same pitch together so you hold the sound smoothly across beats or bar lines.',
        audio: [{ label: '♪ Dotted rhythm (LONG–short)', play: { kind: 'rhythm', pattern: [2, 0, 0, 1, 2, 0, 0, 1], bpm: 108, subdivision: 2 } }],
        tip: 'Practice counting subdivisions aloud (“1 & 2 & 3 & 4 &”) — rhythm research shows vocalizing & tapping locks timing in far faster than reading alone.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In 4/4 time, how many beats does a dotted quarter note last?',
          options: ['1 beat', '1.5 beats', '2 beats', '3 beats'],
          answer: 1,
          explain: 'A quarter note (1) plus half of its value (0.5) equals 1.5 beats.'
        }
      }
    ]
  },

  'rm-syncopation': {
    duration: '3 min',
    slides: [
      {
        title: 'Syncopation: groove on the offbeat',
        body: 'When you accent weak beats or the “<strong>&</strong>” between beats, you create <strong>syncopation</strong>. That tiny surprise pulls your body forward — it’s the secret engine behind funk, reggae, hip-hop, and modern pop.',
        audio: [
          { label: '♪ Straight beats', play: { kind: 'rhythm', pattern: [2, 0, 1, 0, 1, 0, 1, 0], bpm: 104, subdivision: 2 } },
          { label: '♪ Syncopated offbeat', play: { kind: 'rhythm', pattern: [2, 0, 0, 1, 0, 1, 0, 1], bpm: 104, subdivision: 2 } }
        ]
      },
      {
        title: 'Triplets & Swing feel',
        body: 'A <strong>triplet</strong> fits <strong>3 even notes</strong> into the space of 2 (“tri-pl-et”). <strong>Swing</strong> softens straight eighth notes into a lilting long–short triplet feel: “ONE – (two) – a, TWO – (two) – a”.',
        audio: [{ label: '♪ Triplet pulse (3 per beat)', play: { kind: 'rhythm', pattern: [2, 1, 1, 1, 1, 1], bpm: 84, subdivision: 3 } }],
        tip: 'Try the new <strong>Rhythm</strong> tab inside Ear Training to tap grooves back directly on your phone!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does syncopation do in a rhythm?',
          options: ['Removes all rests', 'Accents weak beats or offbeats', 'Speeds up the tempo', 'Only uses whole notes'],
          answer: 1,
          explain: 'Syncopation places emphasis where listeners least expect it — on offbeats or weak beats.'
        }
      }
    ]
  },

  'rm-dynamics': {
    duration: '2 min',
    slides: [
      {
        title: 'Dynamics shape emotion',
        body: 'Two identical chords can feel completely different depending on volume. Musicians use Italian markings: <strong>p</strong> (piano, soft), <strong>mf</strong> (mezzo-forte, medium loud), <strong>f</strong> (forte, loud), plus <strong>crescendo</strong> (gradually louder) and <strong>decrescendo</strong> (gradually softer).',
        audio: [
          { label: '♪ Soft (p)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ Warm rise (crescendo)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67] } }
        ]
      },
      {
        title: 'Tempo & Articulation',
        body: '<strong>Tempo (BPM)</strong> sets the speed: Adagio (~70), Andante (~90), Allegro (~130). <strong>Articulation</strong> shapes how notes connect: <em>legato</em> (smooth & connected) vs. <em>staccato</em> (short & crisp).',
        tip: 'Great phrasing breathes like speech — lean softly into the tension note and relax slightly on the resolution.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does “staccato” tell you to do?',
          options: ['Play smoothly connected', 'Play short and detached', 'Play gradually louder', 'Hold notes twice as long'],
          answer: 1,
          explain: 'Staccato notes are clipped short with crisp tiny gaps between them.'
        }
      }
    ]
  },

  'rm-maj-scale': {
    duration: '3 min',
    slides: [
      {
        title: 'The blueprint for every Major scale',
        body: 'Every major scale — no matter which note you start on — follows the exact same step formula: <strong>W – W – H – W – W – W – H</strong>. Starting on C happens to use only white keys!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [{ label: '♪ Play C Major Scale', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } }]
      },
      {
        title: 'Scale degrees give notes a job',
        body: 'Musicians number the notes of a scale <strong>1 to 7</strong>. Degree <strong>1 (Tonic)</strong> feels like home. Degree <strong>7 (Leading Tone)</strong> sits one half-step below home and pulls irresistibly back up to 1.',
        staff: { midis: [60, 62, 64, 65, 67, 69, 71, 72], stacked: false },
        audio: [{ label: '♪ Feel 7 pull home to 1 (B → C)', play: { kind: 'interval', midis: [71, 72] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is the step formula of a Major scale?',
          options: ['W–H–W–W–H–W–W', 'W–W–H–W–W–W–H', 'W–W–W–H–W–W–H', 'H–W–W–H–W–W–W'],
          answer: 1,
          explain: 'W–W–H–W–W–W–H produces the bright major scale from any starting note.'
        }
      }
    ]
  },

  'rm-min-scale': {
    duration: '3 min',
    slides: [
      {
        title: 'Major vs. Natural Minor mood',
        body: 'The natural minor scale uses the formula <strong>W – H – W – W – H – W – W</strong>. Compare it directly against major — lowering degrees <strong>3, 6, and 7</strong> transforms sunny brightness into reflective calm.',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 67, 69], rootMidi: 57 },
        audio: [
          { label: '♪ C Major', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ A Natural Minor', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 67, 69] } }
        ]
      },
      {
        title: 'Relative keys share all the same notes',
        body: 'Notice that <strong>A Natural Minor</strong> uses the exact same white keys as <strong>C Major</strong> — just starting on degree 6 (A)! To find any major key’s relative minor, count down 3 half steps.',
        tip: '<strong>C Major</strong> ⇄ <strong>A minor</strong> · <strong>G Major</strong> ⇄ <strong>E minor</strong> · <strong>F Major</strong> ⇄ <strong>D minor</strong>.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which minor key shares the exact same notes as C Major?',
          options: ['C minor', 'D minor', 'A minor', 'E minor'],
          answer: 2,
          explain: 'A is 3 semitones below C (degree 6), so A minor is the relative minor of C Major.'
        }
      }
    ]
  },

  'rm-pentatonic': {
    duration: '2 min',
    slides: [
      {
        title: 'Five notes that never clash',
        body: 'Take the Major scale and remove degrees <strong>4 and 7</strong> (the two notes involved in tense half-steps). What remains is the <strong>Major Pentatonic (1–2–3–5–6)</strong> — pure, effortless melody used across folk, pop, and classical traditions worldwide.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 67, 69, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major Pentatonic', play: { kind: 'scale', midis: [60, 62, 64, 67, 69, 72] } },
          { label: '♪ A Minor Pentatonic', play: { kind: 'scale', midis: [57, 60, 62, 64, 67, 69] } }
        ]
      },
      {
        title: 'Minor Pentatonic for blues & rock',
        body: 'The exact same 5 white keys starting on A give you <strong>A Minor Pentatonic (1–♭3–4–5–♭7)</strong> — the go-to soloing vocabulary of blues, rock, and R&B.',
        tip: 'Shortcut: Every black key on the piano forms an instant F♯ Major / D♯ Minor pentatonic scale!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two degrees are dropped from the Major scale to build Major Pentatonic?',
          options: ['2 and 6', '3 and 5', '4 and 7', '1 and 5'],
          answer: 2,
          explain: 'Dropping 4 and 7 removes the tritone and both half-steps, leaving 5 consonant notes.'
        }
      }
    ]
  },

  'rm-intervals-core': {
    duration: '3 min',
    slides: [
      {
        title: 'Consonance feels at rest',
        body: 'Intervals describe the distance and emotional friction between two pitches. <strong>Octaves, Perfect 5ths, Perfect 4ths, and 3rds/6ths</strong> sound smooth and blended — acoustic waves that reinforce each other cleanly.',
        audio: [
          { label: '♪ Perfect 5th (C–G)', play: { kind: 'interval', midis: [60, 67] } },
          { label: '♪ Major 3rd (C–E)', play: { kind: 'interval', midis: [60, 64] } }
        ]
      },
      {
        title: 'Dissonance drives motion',
        body: '<strong>Minor 2nds (1 semitone), Tritones (6 semitones), and Major 7ths (11 semitones)</strong> buzz with acoustic tension. Music needs dissonance — it creates the urge to move forward toward resolution!',
        audio: [
          { label: '♪ Minor 2nd (C–C♯)', play: { kind: 'interval', midis: [60, 61] } },
          { label: '♪ Tritone (C–F♯)', play: { kind: 'interval', midis: [60, 66] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval is considered the most unstable tension split exactly halfway across an octave?',
          options: ['Perfect 5th', 'Major 3rd', 'Tritone (6 semitones)', 'Octave'],
          answer: 2,
          explain: 'The tritone sits 6 semitones from the root — exactly half of the 12-semitone octave.'
        }
      }
    ]
  },

  'rm-maj-min-triad': {
    duration: '3 min',
    slides: [
      {
        title: 'A chord is stacked intervals',
        body: 'Start on any note (the <strong>Root</strong>), skip a letter to add the <strong>3rd</strong>, and skip another letter to add the <strong>5th</strong>. That three-note stack is a <strong>triad</strong>.',
        staff: { midis: [60, 64, 67], stacked: true },
        piano: { startMidi: 60, octaves: 1, highlights: [60, 64, 67], rootMidi: 60 },
        audio: [{ label: '♪ Hear C Major (C–E–G)', play: { kind: 'chord', midis: [60, 64, 67] } }]
      },
      {
        title: 'The 3rd decides happy vs. sad',
        body: 'Lower ONLY the middle note (the 3rd) by one half-step — from E to E♭ — and the entire chord shifts from bright <strong>Major</strong> to wistful <strong>Minor</strong>. The outer 5th (C–G) never moves!',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 63, 67], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (1–3–5)', play: { kind: 'chord', midis: [60, 64, 67] } },
          { label: '♪ C Minor (1–♭3–5)', play: { kind: 'chord', midis: [60, 63, 67] } }
        ]
      },
      {
        title: 'Quick check: Build C Minor',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Minor triad (C – E♭ – G)</strong>.',
          target: [60, 63, 67],
          explain: 'C (root), E♭ (minor 3rd, 3 semitones up), and G (perfect 5th, 7 semitones up).'
        }
      }
    ]
  },

  'rm-aug-dim': {
    duration: '3 min',
    slides: [
      {
        title: 'Squeezing vs. stretching the 5th',
        body: 'Major & minor keep a steady Perfect 5th. Changing that 5th creates two dramatic colors:<br>• <strong>Diminished (°)</strong>: minor 3rd + minor 3rd (<strong>1–♭3–♭5</strong>) — tight, anxious, pulls inward.<br>• <strong>Augmented (+)</strong>: major 3rd + major 3rd (<strong>1–3–♯5</strong>) — dreamy, floating, expands outward.',
        audio: [
          { label: '♪ C Diminished (C–E♭–G♭)', play: { kind: 'chord', midis: [60, 63, 66] } },
          { label: '♪ C Augmented (C–E–G♯)', play: { kind: 'chord', midis: [60, 64, 68] } }
        ]
      },
      {
        title: 'Quick check: Build C Augmented',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of a <strong>C Augmented triad (C – E – G♯)</strong>.',
          target: [60, 64, 68],
          explain: 'C (0) + E (4 semitones) + G♯ (8 semitones): two equal major 3rds stacked!'
        }
      }
    ]
  },

  'rm-diatonic': {
    duration: '4 min',
    slides: [
      {
        title: 'Every scale creates 7 built-in chords',
        body: 'If you pick a white key in C Major and play every other white key above it (1–3–5), you naturally get a family of 7 chords that <em>all belong together</em> — called <strong>diatonic chords</strong>.',
        audio: [{ label: '♪ Hear I – ii – iii – IV – V – vi', play: { kind: 'progression', chords: [[60, 64, 67], [62, 65, 69], [64, 67, 71], [65, 69, 72], [67, 71, 74], [69, 72, 76]] } }],
        tip: '<strong>Uppercase = Major</strong> (I, IV, V) · <strong>lowercase = minor</strong> (ii, iii, vi) · <strong>° = diminished</strong> (vii°).'
      },
      {
        title: 'The 3 jobs of chords',
        body: '<strong>Tonic (I, vi, iii)</strong> feels like resting at home. <strong>Subdominant (IV, ii)</strong> drifts away to explore. <strong>Dominant (V, vii°)</strong> builds tension that pulls you strongly back to home!',
        audio: [
          { label: '♪ Home → Away → Tension → Home (I–IV–V–I)', play: { kind: 'progression', chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In any Major key, which three Roman numerals are MAJOR chords?',
          options: ['ii, iii, vi', 'I, IV, V', 'I, ii, V', 'iii, IV, vii°'],
          answer: 1,
          explain: 'I, IV, and V are always major; ii, iii, vi are minor; vii° is diminished.'
        }
      }
    ]
  },

  'rm-circle5': {
    duration: '3 min',
    slides: [
      {
        title: 'The map of all 12 keys',
        body: 'Imagine a clock face of keys. Stepping <strong>clockwise by a Perfect 5th</strong> (C → G → D → A → E → B) adds <strong>one sharp (♯)</strong> each time. Stepping <strong>counter-clockwise by a Perfect 4th</strong> (C → F → B♭ → E♭ → A♭) adds <strong>one flat (♭)</strong>.',
        audio: [{ label: '♪ Climb by 5ths (C → G → D → A)', play: { kind: 'progression', chords: [[60, 64, 67], [67, 71, 74], [62, 66, 69], [69, 73, 76]] } }],
        tip: 'Neighboring keys on the Circle share <strong>6 out of 7 notes</strong> — which is why moving between I, IV, and V feels effortlessly smooth!'
      },
      {
        title: 'Finding IV and V instantly',
        body: 'Pick ANY key on the clock. Its <strong>V chord</strong> is always one step clockwise; its <strong>IV chord</strong> is one step counter-clockwise. In C: F (left) – C (center) – G (right)!',
        tip: 'Order of sharps: <strong>F C G D A E B</strong> (“Father Charles Goes Down And Ends Battle”). Reverse it for flats.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Moving one step clockwise from C on the Circle of Fifths lands on which key?',
          options: ['F Major (1 flat)', 'G Major (1 sharp)', 'D Major (2 sharps)', 'A minor'],
          answer: 1,
          explain: 'A perfect 5th above C is G, so G Major adds the first sharp (F♯).'
        }
      }
    ]
  },

  'rm-key-sigs': {
    duration: '3 min',
    slides: [
      {
        title: 'Same formula, all 12 keys',
        body: 'A <strong>key signature</strong> places the needed sharps or flats once at the start of the staff so you don’t have to repeat them on every measure. Apply <strong>W–W–H–W–W–W–H</strong> starting on D, and you automatically need <strong>F♯ and C♯</strong>.',
        piano: { startMidi: 60, octaves: 2, highlights: [62, 64, 66, 67, 69, 71, 73, 74], rootMidi: 62 },
        audio: [
          { label: '♪ C Major (0 sharps)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ D Major (F♯, C♯)', play: { kind: 'scale', midis: [62, 64, 66, 67, 69, 71, 73, 74] } }
        ]
      },
      {
        title: 'Transposition builds real fluency',
        body: 'Learning a chord or melody only in C locks you to white keys. <strong>Transposing</strong> shifts every note by the same number of semitones — the intervals and emotion stay identical!',
        tip: 'Turn on <strong>All 12 Keys</strong> inside Ear Training to practice recognizing intervals and degrees beyond C major.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How many sharps are in the key of D Major?',
          options: ['0 sharps', '1 sharp (F♯)', '2 sharps (F♯, C♯)', '3 sharps (F♯, C♯, G♯)'],
          answer: 2,
          explain: 'C (0) → G (1: F♯) → D (2: F♯, C♯).'
        }
      }
    ]
  },

  'rm-inversions': {
    duration: '3 min',
    slides: [
      {
        title: 'Same chord, different bass note',
        body: 'A triad has 3 notes, so it can sit in 3 positions:<br>• <strong>Root position (I)</strong>: root on bottom (C–E–G)<br>• <strong>1st inversion (I6 / C/E)</strong>: 3rd on bottom (E–G–C)<br>• <strong>2nd inversion (I64 / C/G)</strong>: 5th on bottom (G–C–E)',
        piano: { startMidi: 60, octaves: 2, highlights: [64, 67, 72], rootMidi: 64 },
        audio: [{ label: '♪ Root → 1st → 2nd inversion', play: { kind: 'progression', chords: [[60, 64, 67], [64, 67, 72], [67, 72, 76]] } }]
      },
      {
        title: 'Why musicians invert chords',
        body: 'Jumping between root-position chords sounds clunky. Inverting chords lets your hand move minimally and creates smooth, singing bass lines like <strong>C → G/B → Am → F</strong>.',
        audio: [{ label: '♪ Walking bass (C → G/B → Am)', play: { kind: 'progression', chords: [[60, 64, 67], [59, 62, 67], [57, 60, 64]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a C/E chord (first inversion of C Major), which note is played lowest in the bass?',
          options: ['C', 'E', 'G', 'B'],
          answer: 1,
          explain: 'In slash-chord notation, the letter after the slash is the bass note (the 3rd, E).'
        }
      }
    ]
  }
};
```

### `js/lessons-l2.js`

```javascript
/**
 * Sonata — Intermediate (L2) Interactive Lessons (17 handcrafted lessons)
 */

export const LESSONS_L2 = {
  'rm-maj7-min7': {
    duration: '3 min',
    slides: [
      {
        title: 'Adding the 7th transforms triads',
        body: 'Stack one more skip on top of a triad to add the <strong>7th</strong>:<br>• <strong>Maj7 (1–3–5–7)</strong>: bright triad + major 7th = lush, dreamy, lo-fi nostalgia.<br>• <strong>min7 (1–♭3–5–♭7)</strong>: minor triad + minor 7th = smooth, velvet R&B warmth.',
        audio: [
          { label: '♪ Cmaj7 (C–E–G–B)', play: { kind: 'chord', midis: [60, 64, 67, 71] } },
          { label: '♪ Dm7 (D–F–A–C)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'Quick check: Build Cmaj7',
        pianoQuiz: {
          prompt: 'Tap the 4 keys of a <strong>Cmaj7 chord (C – E – G – B)</strong>.',
          target: [60, 64, 67, 71],
          explain: 'Major triad (C–E–G) crowned by the major 7th (B) just one half-step below C!'
        }
      }
    ]
  },

  'rm-dom7': {
    duration: '3 min',
    slides: [
      {
        title: 'Why G7 pulls so hard to C',
        body: 'Take a G major triad (G–B–D) and add a minor 7th on top (F) to make <strong>G7</strong>. Hidden inside G7 is a restless <strong>tritone</strong> between <strong>B and F</strong>.',
        staff: { midis: [55, 59, 62, 65], stacked: true },
        audio: [
          { label: '♪ Just the tritone (B–F)', play: { kind: 'interval', midis: [59, 65] } },
          { label: '♪ G7 → C resolution', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Gravity inside the chord',
        body: 'When resolving from G7 to C, <strong>B</strong> glides up a half-step to <strong>C</strong> while <strong>F</strong> glides down a half-step to <strong>E</strong>. That inward squeeze is one of the strongest forces in music!',
        piano: { startMidi: 55, octaves: 2, highlights: [55, 59, 62, 65], rootMidi: 55 }
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What hidden interval inside a dominant 7th chord drives its pull to resolve?',
          options: ['Perfect 5th', 'Octave', 'Tritone', 'Major 2nd'],
          answer: 2,
          explain: 'The tritone between the 3rd (B) and ♭7th (F) resolves stepwise to C and E.'
        }
      }
    ]
  },

  'rm-half-dim-dim7': {
    duration: '3 min',
    slides: [
      {
        title: 'Two kinds of diminished 7th chords',
        body: 'Both start with a diminished triad (<strong>1–♭3–♭5</strong>), then differ by just one half-step on the top note:<br>• <strong>Half-diminished (ø7 / m7♭5)</strong>: adds a <strong>♭7</strong> (Bm7♭5: B–D–F–A). Noir, bittersweet tension.<br>• <strong>Fully diminished (°7)</strong>: adds a <strong>𝄫7 (6)</strong> (C°7: C–E♭–G♭–A). Pure symmetry — every note is 3 semitones apart!',
        audio: [
          { label: '♪ Bm7♭5 (ø7)', play: { kind: 'chord', midis: [59, 62, 65, 69] } },
          { label: '♪ C°7 (dim7)', play: { kind: 'chord', midis: [60, 63, 66, 69] } }
        ]
      },
      {
        title: 'Where they shine',
        body: 'Use <strong>iiø7</strong> to kick off minor turnarounds (<strong>Bm7♭5 → E7 → Am</strong>). Use <strong>°7</strong> to pass smoothly between chords or pivot dramatically into unexpected keys.',
        audio: [{ label: '♪ Minor iiø–V–i (Bm7♭5 → E7 → Am)', play: { kind: 'progression', chords: [[59, 62, 65, 69], [52, 56, 59, 62], [57, 60, 64]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval separates every adjacent pair of notes in a fully diminished 7th (°7) chord?',
          options: ['Major 2nd (2 semitones)', 'Minor 3rd (3 semitones)', 'Major 3rd (4 semitones)', 'Perfect 4th (5 semitones)'],
          answer: 1,
          explain: '°7 divides the 12-semitone octave symmetrically into four minor 3rds (0, 3, 6, 9).'
        }
      }
    ]
  },

  'rm-sus': {
    duration: '2 min',
    slides: [
      {
        title: 'Suspending the 3rd creates airiness',
        body: 'Replace the 3rd of a triad with either the <strong>2nd (sus2: 1–2–5)</strong> or the <strong>4th (sus4: 1–4–5)</strong>. With no 3rd to tell your ear “major” or “minor,” suspended chords float in open, cinematic suspense.',
        piano: { startMidi: 60, octaves: 1, highlights: [60, 65, 67], rootMidi: 60 },
        audio: [
          { label: '♪ Csus4 → C resolution', play: { kind: 'progression', chords: [[60, 65, 67], [60, 64, 67]] } },
          { label: '♪ Csus2 (C–D–G)', play: { kind: 'chord', midis: [60, 62, 67] } }
        ]
      },
      {
        title: 'Quick check: Build Csus4',
        pianoQuiz: {
          prompt: 'Tap the 3 keys of <strong>Csus4 (C – F – G)</strong>.',
          target: [60, 65, 67],
          explain: 'Replace E with F (the 4th) — feel how strongly F wants to fall back to E!'
        }
      }
    ]
  },

  'rm-add9': {
    duration: '2 min',
    slides: [
      {
        title: 'Color without complexity',
        body: '<strong>add9 (1–3–5–9)</strong> keeps the triad intact and tacks on the 2nd an octave higher — skipping the 7th. <strong>6th chords (1–3–5–6)</strong> add warm vintage sparkle used everywhere from classic jazz endings to indie pop.',
        audio: [
          { label: '♪ Cadd9 (C–E–G–D)', play: { kind: 'chord', midis: [60, 64, 67, 74] } },
          { label: '♪ C6 (C–E–G–A)', play: { kind: 'chord', midis: [60, 64, 67, 69] } }
        ],
        tip: 'Notice the difference: <strong>Cadd9</strong> has NO B/B♭; <strong>Cmaj9</strong> includes the major 7th (B) too.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How is a Cadd9 chord different from a Cmaj9 chord?',
          options: ['Cadd9 drops the 5th', 'Cadd9 omits the 7th', 'Cadd9 lowers the 3rd', 'They are identical'],
          answer: 1,
          explain: '“add9” adds the 9th directly onto a plain triad with no 7th underneath.'
        }
      }
    ]
  },

  'rm-dorian': {
    duration: '3 min',
    slides: [
      {
        title: 'Dorian: minor with a hopeful glow',
        body: 'Research in ear pedagogy shows modes click fastest when compared in <strong>parallel</strong> (same root C!). Start with C Natural Minor, then raise ONLY degree <strong>6 (A♭ → A♮)</strong>. That single bright note creates the cool, soulful <strong>Dorian</strong> mode.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 70, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Natural Minor (A♭)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Dorian (A♮)', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 70, 72] } }
        ]
      },
      {
        title: 'The signature Dorian vamp',
        body: 'Because of that raised 6th, the <strong>IV chord in Dorian is MAJOR</strong>! vamping <strong>i → IV (Cm → F)</strong> delivers instant Santana, Daft Punk, and Miles Davis mood.',
        audio: [{ label: '♪ Hear Cm7 → F7 vamp', play: { kind: 'progression', chords: [[60, 63, 67, 70], [53, 57, 60, 63], [60, 63, 67, 70], [53, 57, 60, 63]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Compared to Natural Minor, which single scale degree is raised in Dorian?',
          options: ['3rd', '4th', '6th', '7th'],
          answer: 2,
          explain: 'Raising the 6th degree gives Dorian its signature bright, major IV chord.'
        }
      }
    ]
  },

  'rm-mixo': {
    duration: '2 min',
    slides: [
      {
        title: 'Mixolydian: relaxed major with a flat 7',
        body: 'Take a bright C Major scale and lower ONLY degree <strong>7 (B → B♭)</strong>. Without the sharp leading-tone pull, Mixolydian feels sunny, grounded, and endlessly groovy — the sound of classic rock, blues, and funk.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 65, 67, 69, 70, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (B♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Mixolydian (B♭)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 70, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note change turns C Major into C Mixolydian?',
          options: ['Raising F to F♯', 'Lowering E to E♭', 'Lowering B to B♭', 'Lowering A to A♭'],
          answer: 2,
          explain: 'Mixolydian is simply a Major scale with a flat 7th (♭7).'
        }
      }
    ]
  },

  'rm-lydian': {
    duration: '2 min',
    slides: [
      {
        title: 'Lydian: floating wonder',
        body: 'Raise ONLY degree <strong>4 (F → F♯)</strong> in a Major scale and you unlock <strong>Lydian</strong> — the brightest mode of all. Film composers love its soaring, magical lift.',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 64, 66, 67, 69, 71, 72], rootMidi: 60 },
        audio: [
          { label: '♪ C Major (F♮)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 69, 71, 72] } },
          { label: '♪ C Lydian (F♯)', play: { kind: 'scale', midis: [60, 62, 64, 66, 67, 69, 71, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is the signature altered note of Lydian mode?',
          options: ['♭7', '♯4', '♭2', '♭6'],
          answer: 1,
          explain: 'The raised 4th (♯4) eliminates the downward gravity of the normal 4th, making Lydian float.'
        }
      }
    ]
  },

  'rm-phrygian-locrian': {
    duration: '3 min',
    slides: [
      {
        title: 'The two darkest modes',
        body: '• <strong>Phrygian (1–♭2–♭3–4–5–♭6–♭7)</strong>: Natural minor with a lowered <strong>♭2</strong>. That tight half-step above home creates instant Spanish, flamenco, and cinematic suspense.<br>• <strong>Locrian (1–♭2–♭3–4–♭5–♭6–♭7)</strong>: Lowers the 5th too (<strong>♭5</strong>), making even the home chord diminished and restless.',
        audio: [
          { label: '♪ C Phrygian (♭2 = D♭)', play: { kind: 'scale', midis: [60, 61, 63, 65, 67, 68, 70, 72] } },
          { label: '♪ C Locrian (♭2 & ♭5)', play: { kind: 'scale', midis: [60, 61, 63, 65, 66, 68, 70, 72] } }
        ]
      },
      {
        title: 'Mode brightness ladder (bright → dark)',
        body: 'Remember all 7 diatonic modes in one sweep — each step lowers one more note:<br><strong>Lydian</strong> (♯4) → <strong>Ionian</strong> → <strong>Mixolydian</strong> (♭7) → <strong>Dorian</strong> (♭3,♭7) → <strong>Aeolian</strong> (+♭6) → <strong>Phrygian</strong> (+♭2) → <strong>Locrian</strong> (+♭5).'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which note gives Phrygian its unmistakable dark half-step pull down to home?',
          options: ['♯4', '♭2', '♮6', '♮7'],
          answer: 1,
          explain: 'The lowered 2nd degree (♭2) sits just one half-step above the tonic.'
        }
      }
    ]
  },

  'rm-harm-min': {
    duration: '3 min',
    slides: [
      {
        title: 'Creating a strong V7 → i in minor',
        body: 'Natural minor has a minor v chord (Em → Am), which feels gentle. Raising the <strong>7th degree (G → G♯)</strong> creates the <strong>Harmonic Minor</strong> scale — turning v into a magnetic <strong>E7 dominant</strong> pulling powerfully home to A minor!',
        piano: { startMidi: 57, octaves: 2, highlights: [57, 59, 60, 62, 64, 65, 68, 69], rootMidi: 57 },
        audio: [
          { label: '♪ A Harmonic Minor', play: { kind: 'scale', midis: [57, 59, 60, 62, 64, 65, 68, 69] } },
          { label: '♪ E7 → Am cadence', play: { kind: 'progression', chords: [[52, 56, 59, 62], [57, 60, 64]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Why was Harmonic Minor invented?',
          options: ['To remove all sharps', 'To create a leading tone & strong V7 → i pull', 'To sound like pentatonic', 'To match Lydian'],
          answer: 1,
          explain: 'Raising degree 7 adds a half-step leading tone into tonic, giving minor keys dominant resolution.'
        }
      }
    ]
  },

  'rm-melodic-min': {
    duration: '3 min',
    slides: [
      {
        title: 'Melodic minor: smooth & sleek',
        body: 'Harmonic minor leaves a wide 3-semitone leap between ♭6 and ♮7. Raising the <strong>6th degree too</strong> creates <strong>Melodic Minor (1–2–♭3–4–5–6–7)</strong> — literally a Major scale with just a minor 3rd!',
        piano: { startMidi: 60, octaves: 2, highlights: [60, 62, 63, 65, 67, 69, 71, 72], rootMidi: 60 },
        audio: [{ label: '♪ C Melodic Minor', play: { kind: 'scale', midis: [60, 62, 63, 65, 67, 69, 71, 72] } }],
        tip: 'In classical music it descends as natural minor; in modern jazz it keeps ♮6 & ♮7 both ways and spawns the <em>Lydian Dominant</em> and <em>Altered</em> scales!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How does ascending Melodic Minor differ from a Major scale?',
          options: ['It lowers the 3rd only (♭3)', 'It lowers 3, 6, and 7', 'It raises the 4th (♯4)', 'It lowers the 2nd (♭2)'],
          answer: 0,
          explain: '1–2–♭3–4–5–6–7 differs from major by only one note: the minor 3rd!'
        }
      }
    ]
  },

  'rm-authentic': {
    duration: '2 min',
    slides: [
      {
        title: 'The musical period: V → I',
        body: 'An <strong>Authentic Cadence (V → I)</strong> is the strongest sense of “finished” in Western harmony. It pairs the dominant chord’s leading-tone & tritone pull with a confident drop down a 5th into home.',
        audio: [{ label: '♪ G7 → C (Authentic)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }],
        tip: 'When both chords are in root position with the tonic note on top of I, it’s called a <strong>Perfect Authentic Cadence (PAC)</strong>.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord motion creates an Authentic Cadence?',
          options: ['IV → I', 'V → I', 'V → vi', 'I → IV'],
          answer: 1,
          explain: 'V → I delivers the strongest dominant-to-tonic closure.'
        }
      }
    ]
  },

  'rm-plagal': {
    duration: '2 min',
    slides: [
      {
        title: 'The “Amen” cadence: IV → I',
        body: 'A <strong>Plagal Cadence (IV → I)</strong> resolves warmly without dominant tritone tension. The root C acts as a comforting common tone while F and A glide gently down to E and G.',
        audio: [
          { label: '♪ F → C (Plagal)', play: { kind: 'progression', chords: [[53, 57, 60], [60, 64, 67]] } },
          { label: '♪ Compare: G7 → C (Authentic)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord pair forms a Plagal (“Amen”) cadence?',
          options: ['IV → I', 'ii → V', 'V → vi', 'iii → I'],
          answer: 0,
          explain: 'IV → I gives a warm, relaxed release without a dominant tritone.'
        }
      }
    ]
  },

  'rm-deceptive': {
    duration: '2 min',
    slides: [
      {
        title: 'Plot twist harmony: V → vi',
        body: 'Your ear expects <strong>V7</strong> to land on <strong>I</strong>. When it sidesteps to <strong>vi</strong> instead (G7 → Am), you hear a <strong>Deceptive Cadence</strong> — keeping the phrase alive with a bittersweet emotional twist.',
        audio: [
          { label: '♪ G7 → Am (Deceptive)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [57, 60, 64]] } },
          { label: '♪ G7 → C (Expected)', play: { kind: 'progression', chords: [[55, 59, 62, 65], [60, 64, 67]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a deceptive cadence in C major, G7 resolves to which surprise chord?',
          options: ['F Major', 'A minor (vi)', 'D minor (ii)', 'C Major (I)'],
          answer: 1,
          explain: 'vi shares two notes with I (C and E), making it a believable yet bittersweet detour.'
        }
      }
    ]
  },

  'rm-1564': {
    duration: '3 min',
    slides: [
      {
        title: 'Four chords, hundreds of songs',
        body: '<strong>I – V – vi – IV</strong> (in C: <strong>C → G → Am → F</strong>) blends the three strongest major chords with the warm, emotional vi chord. Rotating where you start gives it a completely new vibe.',
        audio: [
          { label: '♪ Bright pop (I–V–vi–IV)', play: { kind: 'progression', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]] } },
          { label: '♪ Emotional minor start (vi–IV–I–V)', play: { kind: 'progression', chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In the key of C Major, what are the chords of I – V – vi – IV?',
          options: ['C – F – G – Am', 'C – G – Am – F', 'C – Dm – G – F', 'Am – F – G – C'],
          answer: 1,
          explain: 'I = C, V = G, vi = Am, IV = F.'
        }
      }
    ]
  },

  'rm-form': {
    duration: '3 min',
    slides: [
      {
        title: 'How melodies tell a story',
        body: 'Great music balances <strong>repetition</strong> (so listeners remember it) with <strong>contrast</strong> (so they stay engaged). Small <strong>motifs</strong> build into 4-bar <strong>phrases</strong>. A pair of phrases — question ending on V, answer ending on I — forms a classic <strong>period</strong>.',
        audio: [{ label: '♪ Short motif & answer', play: { kind: 'scale', midis: [60, 62, 64, 67, 64, 62, 60] } }]
      },
      {
        title: 'Classic song forms',
        body: '• <strong>AABA (32-bar)</strong>: Jazz standards & timeless ballads (B is the bridge).<br>• <strong>Verse – Chorus – Bridge</strong>: Pop & rock — verses tell the story, chorus delivers the emotional payoff, bridge shifts perspective.',
        tip: 'Next time you listen to a favorite song, tap your fingers and count bars in groups of 4 and 8 — you’ll instantly spot the architecture!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a classic question-and-answer musical period, which chord does the “question” phrase typically pause on?',
          options: ['I (tonic)', 'V (dominant half-cadence)', 'vi', '♭II'],
          answer: 1,
          explain: 'Ending the first phrase on V leaves tension hanging open until the answer phrase closes on I.'
        }
      }
    ]
  },

  'rm-blues-12': {
    duration: '3 min',
    slides: [
      {
        title: 'The 12-Bar Blues blueprint',
        body: 'One of the most influential forms ever created uses just three dominant 7th chords across 12 bars:<br>• Bars 1–4: <strong>I7</strong> (4 bars)<br>• Bars 5–6: <strong>IV7</strong> (2 bars) · Bars 7–8: <strong>I7</strong> (2 bars)<br>• Bars 9–12: <strong>V7 → IV7 → I7 → V7</strong> (turnaround)',
        audio: [{ label: '♪ Hear C7 → F7 → G7 → C7', play: { kind: 'progression', chords: [[60, 64, 67, 70], [53, 57, 60, 63], [55, 59, 62, 65], [60, 64, 67, 70]] } }]
      },
      {
        title: 'Harmonic rhythm shapes momentum',
        body: '<strong>Harmonic rhythm</strong> means how fast chords change. Notice the blues holds I7 slowly for 4 bars, then speeds up to one chord per bar at the end — building excitement right back into bar 1!',
        tip: 'Try pairing a C minor pentatonic melody right on top of C7 — that ♭3 vs ♮3 rub IS the blues sound.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What does “harmonic rhythm” describe?',
          options: ['The tempo in BPM', 'How fast chords change per measure', 'How loud the bass plays', 'The drum kit pattern'],
          answer: 1,
          explain: 'Harmonic rhythm is the pace at which harmony shifts from one chord to the next.'
        }
      }
    ]
  }
};
```

### `js/lessons-l3.js`

```javascript
/**
 * Sonata — Advanced (L3) Interactive Lessons (13 handcrafted lessons)
 */

export const LESSONS_L3 = {
  'rm-sec-dom': {
    duration: '3 min',
    slides: [
      {
        title: 'Borrowing gravity for ANY chord',
        body: 'Normally only V7 pulls strongly back to I. A <strong>secondary dominant</strong> temporarily aims a dominant 7th at <em>any other</em> diatonic chord — like putting <strong>D7 (V/V)</strong> right before G, or <strong>E7 (V/vi)</strong> right before Am.',
        audio: [{ label: '♪ C → D7 → G → C (V/V)', play: { kind: 'progression', chords: [[60, 64, 67], [62, 66, 69, 72], [67, 71, 74], [60, 64, 67]] } }],
        tip: 'Formula: count a Perfect 5th above your target chord and make it a dominant 7th!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In the key of C major, which chord is the secondary dominant V/vi (pulling into A minor)?',
          options: ['G7', 'D7', 'E7', 'F7'],
          answer: 2,
          explain: 'E is a 5th above A, so E7 pulls powerfully into A minor.'
        }
      }
    ]
  },

  'rm-modal-int': {
    duration: '3 min',
    slides: [
      {
        title: 'Borrowing chords from parallel minor',
        body: '<strong>Modal interchange</strong> borrows chords from the parallel minor key (e.g., borrowing from C minor while in C major). The single most iconic move is the bittersweet <strong>major IV → minor iv → I</strong> (<strong>F → Fm → C</strong>).',
        audio: [{ label: '♪ C → F → Fm → C', play: { kind: 'progression', chords: [[60, 64, 67], [53, 57, 60], [53, 56, 60], [60, 64, 67]] } }],
        tip: 'Notice the crying half-step line inside the chords: <strong>A → A♭ → G</strong>!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord is borrowed from C minor in the classic heartache move C → F → Fm → C?',
          options: ['Fm (minor iv)', 'G7 (V7)', 'Am (vi)', 'Dm (ii)'],
          answer: 0,
          explain: 'Fm introduces A♭ (♭6) from parallel minor, creating an aching descent into G.'
        }
      }
    ]
  },

  'rm-tritone-sub': {
    duration: '3 min',
    slides: [
      {
        title: 'Two chords, one shared tritone',
        body: 'G7 contains the tritone <strong>B–F</strong>. Go up 6 semitones (a tritone) to <strong>D♭7</strong> — it contains <strong>F–C♭</strong>, the <em>exact same two pitches</em>! Swapping D♭7 for G7 gives jazz its silky descending chromatic bass line: <strong>Dm7 → D♭7 → Cmaj7</strong>.',
        audio: [
          { label: '♪ Standard: Dm7 → G7 → Cmaj7', play: { kind: 'progression', chords: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71]] } },
          { label: '♪ Tritone sub: Dm7 → D♭7 → Cmaj7', play: { kind: 'progression', chords: [[62, 65, 69, 72], [61, 65, 68, 71], [60, 64, 67, 71]] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which chord is the tritone substitution for G7 in the key of C?',
          options: ['A♭7', 'D♭7', 'B♭7', 'E7'],
          answer: 1,
          explain: 'D♭ sits exactly a tritone (6 semitones) away from G and shares the B–F guide-tone tritone.'
        }
      }
    ]
  },

  'rm-b6-b7': {
    duration: '2 min',
    slides: [
      {
        title: 'The heroic film & game cadence',
        body: 'Borrow both <strong>♭VI (A♭)</strong> and <strong>♭VII (B♭)</strong> from parallel minor and march upward in whole steps into tonic major <strong>I (C)</strong>. Known as the <em>Mario cadence</em>, it explodes with triumphant lift!',
        audio: [{ label: '♪ A♭ → B♭ → C', play: { kind: 'progression', chords: [[56, 60, 63], [58, 62, 65], [60, 64, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In C Major, what are the chords of the heroic ♭VI – ♭VII – I cadence?',
          options: ['F → G → C', 'A♭ → B♭ → C', 'Am → B° → C', 'D♭ → E♭ → C'],
          answer: 1,
          explain: '♭VI = A♭, ♭VII = B♭, I = C — climbing two whole steps into bright tonic!'
        }
      }
    ]
  },

  'rm-extensions': {
    duration: '4 min',
    slides: [
      {
        title: 'Extensions: stacking past the 7th',
        body: 'Keep skipping scale notes above a 7th chord to reach <strong>upper extensions</strong>:<br>• <strong>9th</strong> (same letter as 2nd): lush sweetness.<br>• <strong>11th</strong> (4th): open, modern color (often ♯11 on major chords!).<br>• <strong>13th</strong> (6th): rich, wide-screen warmth.',
        audio: [
          { label: '♪ Cmaj9 (1–3–5–7–9)', play: { kind: 'chord', midis: [60, 64, 67, 71, 74] } },
          { label: '♪ G13 (with F & E)', play: { kind: 'chord', midis: [55, 59, 65, 69, 76] } }
        ]
      },
      {
        title: 'Altered dominants & rootless voicings',
        body: 'On dominant chords, jazz players alter the 5th and 9th (<strong>♭9, ♯9, ♭13, ♯11</strong>) to supercharge the magnetic pull back home. With a bassist handling the root, pianists often drop the root entirely for silky <strong>rootless voicings</strong>.',
        tip: 'Rule of thumb: the <strong>3rd and 7th</strong> define the chord’s function; the <strong>9th/13th</strong> paint its color!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which two notes inside a 9th or 13th chord define its core harmonic identity?',
          options: ['Root and 5th', '3rd and 7th', '5th and 11th', '9th and 13th'],
          answer: 1,
          explain: 'The 3rd (major/minor) and 7th (maj7/♭7) tell the ear the chord’s exact quality and pull.'
        }
      }
    ]
  },

  'rm-modulation': {
    duration: '3 min',
    slides: [
      {
        title: 'Tonicization vs. true modulation',
        body: 'A secondary dominant briefly leans toward another chord for a beat or two (<strong>tonicization</strong>). A true <strong>modulation</strong> moves the entire home key permanently — confirmed by a cadence in the new key.',
        audio: [{ label: '♪ Pivot from C → G major (C – Am – D7 – G)', play: { kind: 'progression', chords: [[60, 64, 67], [69, 72, 76], [62, 66, 69, 72], [67, 71, 74]] } }]
      },
      {
        title: 'Three classic ways to change keys',
        body: '• <strong>Pivot chord</strong>: Use a chord that belongs to <em>both</em> keys (e.g., Am is vi in C AND ii in G).<br>• <strong>Direct (truck-driver) modulation</strong>: Jump straight up a half-step or whole-step for instant chorus lift.<br>• <strong>Chromatic modulation</strong>: Shift one voice smoothly by half-step into the new dominant.',
        tip: 'The smoother your pivot chord shares notes with the new key, the more invisible the key change feels.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In a modulation from C Major to G Major, why is A minor such a smooth pivot chord?',
          options: ['It has no shared notes', 'It is diatonic in both keys (vi in C, ii in G)', 'It is a diminished chord', 'It contains a tritone'],
          answer: 1,
          explain: 'Am functions simultaneously as vi in C and ii in G, seamlessly handing the listener over to D7 → G.'
        }
      }
    ]
  },

  'rm-symmetrical': {
    duration: '3 min',
    slides: [
      {
        title: 'Scales that dissolve gravity',
        body: 'Normal major/minor scales are asymmetric, which helps your ear find home. <strong>Symmetrical scales</strong> repeat identical step patterns so home dissolves:<br>• <strong>Whole-tone</strong> (W–W–W–W–W–W): dreamy, floating impressionism (Debussy).<br>• <strong>Octatonic / Diminished</strong> (W–H–W–H…): 8-note suspense & jazz dominant color.<br>• <strong>Harmonic Major</strong> (1–2–3–4–5–♭6–7): major brightness with a poignant minor-iv glow.',
        audio: [
          { label: '♪ Whole-Tone scale', play: { kind: 'scale', midis: [60, 62, 64, 66, 68, 70, 72] } },
          { label: '♪ Diminished (W–H) scale', play: { kind: 'scale', midis: [60, 62, 63, 65, 66, 68, 69, 71, 72] } },
          { label: '♪ Harmonic Major (♭6)', play: { kind: 'scale', midis: [60, 62, 64, 65, 67, 68, 71, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How many unique pitches make up a Whole-Tone scale?',
          options: ['5 notes', '6 notes', '7 notes', '8 notes'],
          answer: 1,
          explain: '12 semitones divided into 2-semitone whole steps leaves exactly 6 pitches.'
        }
      }
    ]
  },

  'rm-counterpoint': {
    duration: '3 min',
    slides: [
      {
        title: 'Four ways two melodies can move',
        body: '<strong>Counterpoint</strong> weaves independent lines so each voice still sounds singable:<br>• <strong>Contrary motion</strong> (opposite directions) — creates the clearest independence!<br>• <strong>Oblique motion</strong> (one holds, one moves).<br>• <strong>Similar / Parallel</strong> (same direction — use sparingly with 5ths/8ves so voices don’t fuse).',
        audio: [{ label: '♪ Contrary motion (C–G → D–F → E–E)', play: { kind: 'progression', chords: [[60, 67], [62, 65], [64, 64], [60, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which type of melodic motion gives two independent voices the clearest separation?',
          options: ['Parallel octaves', 'Contrary motion', 'Unison doubling', 'Static drones'],
          answer: 1,
          explain: 'Moving voices in opposite directions keeps the ear tracking both lines effortlessly.'
        }
      }
    ]
  },

  'rm-guide-tones': {
    duration: '3 min',
    slides: [
      {
        title: 'Glue progressions with 3rds & 7ths',
        body: 'Track just the <strong>3rd and 7th (guide tones)</strong> through a <strong>ii–V–I (Dm7 → G7 → Cmaj7)</strong>:<br>• Dm7: <strong>F</strong> (3) & <strong>C</strong> (7)<br>• G7: <strong>F</strong> (7, holds!) & <strong>B</strong> (3, C drops ½ step)<br>• Cmaj7: <strong>E</strong> (3, F drops ½ step) & <strong>B</strong> (7, holds!).',
        audio: [{ label: '♪ Guide tones moving smoothly', play: { kind: 'progression', chords: [[60, 65], [59, 65], [59, 64]] } }],
        tip: 'Notice that every voice moves either by <strong>staying put</strong> or stepping just <strong>1 half-step</strong>!'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'In Dm7 → G7 → Cmaj7, which two chord tones form the smooth “guide-tone” line?',
          options: ['Root and 5th', '3rd and 7th', '2nd and 6th', 'Root and 9th'],
          answer: 1,
          explain: '3rds and 7ths swap roles seamlessly across falling-fifths progressions.'
        }
      }
    ]
  },

  'rm-slash': {
    duration: '2 min',
    slides: [
      {
        title: 'Pedal tones & cinematic slash chords',
        body: 'A <strong>pedal point</strong> anchors one unchanging bass note while chords float overhead (e.g., <strong>C → F/C → G/C → C</strong>). It builds hypnotic anticipation before finally releasing the bass.',
        audio: [{ label: '♪ C pedal bass under shifting chords', play: { kind: 'progression', chords: [[60, 64, 67], [60, 65, 69], [60, 67, 71], [60, 64, 67]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What is a “pedal bass” (pedal point)?',
          options: ['Rapidly changing bass notes', 'A sustained/repeated bass note held under changing chords', 'Dropping the bass completely', 'Always playing the 3rd'],
          answer: 1,
          explain: 'Holding one bass pitch anchors harmony and heightens harmonic contrast above it.'
        }
      }
    ]
  },

  'rm-dim-pass': {
    duration: '2 min',
    slides: [
      {
        title: 'Chromatic bridges with °7 chords',
        body: 'Whenever two chords sit a whole step apart (like <strong>C → Dm7</strong>), slip a <strong>diminished 7th</strong> in between: <strong>C → C♯°7 → Dm7</strong>. The bass glides smoothly up in half-steps: C → C♯ → D!',
        audio: [{ label: '♪ C → C♯°7 → Dm7', play: { kind: 'progression', chords: [[60, 64, 67], [61, 64, 67, 70], [62, 65, 69, 72]] } }]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'What makes C♯°7 connect so smoothly between C and Dm7?',
          options: ['It shares the root of C', 'It creates rising chromatic bass motion (C → C♯ → D)', 'It removes the 3rd', 'It is a sus4 chord'],
          answer: 1,
          explain: 'Rising half-step bass motion plus strong leading-tone tension links C to Dm7 effortlessly.'
        }
      }
    ]
  },

  'rm-quartal': {
    duration: '2 min',
    slides: [
      {
        title: 'Stacking 4ths instead of 3rds',
        body: 'Traditional chords stack 3rds (<em>tertian</em>). Stacking <strong>Perfect 4ths (quartal harmony)</strong> — like McCoy Tyner’s <strong>D–G–C–F</strong> — produces wide, open, ambiguous modern jazz textures that sit beautifully behind modal melodies.',
        audio: [
          { label: '♪ Quartal voicing (D–G–C–F)', play: { kind: 'chord', midis: [62, 67, 72, 77] } },
          { label: '♪ Compare: Standard Dm7 (D–F–A–C)', play: { kind: 'chord', midis: [62, 65, 69, 72] } }
        ]
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'Which interval is stacked to build quartal chords?',
          options: ['Minor 3rds', 'Major 3rds', 'Perfect 4ths', 'Tritones'],
          answer: 2,
          explain: '“Quartal” comes from stacking 4ths rather than traditional 3rds.'
        }
      }
    ]
  },

  'rm-odd-meters': {
    duration: '3 min',
    slides: [
      {
        title: 'Odd meters feel natural when grouped',
        body: 'Don’t count to 7 evenly — break odd meters into familiar <strong>2s and 3s</strong>:<br>• <strong>5/4</strong> = <strong>3+2</strong> (“Take Five”: ONE-two-three, FOUR-five)<br>• <strong>7/8</strong> = <strong>2+2+3</strong> (ONE-two, ONE-two, ONE-two-three)',
        audio: [
          { label: '♪ 5/4 (3 + 2 groove)', play: { kind: 'rhythm', pattern: [2, 1, 1, 2, 1], bpm: 120 } },
          { label: '♪ 7/8 (2 + 2 + 3 groove)', play: { kind: 'rhythm', pattern: [2, 1, 2, 1, 2, 1, 1], bpm: 132, subdivision: 2 } }
        ]
      },
      {
        title: 'Polyrhythms: 3 against 2',
        body: 'A <strong>polyrhythm</strong> layers two steady subdivisions inside the same span of time. To feel <strong>3:2</strong>, say: <em>“Nice cup of tea”</em> — both hands hit beat 1 together, then weave unevenly until meeting cleanly again!',
        tip: 'Try clapping <strong>3:2</strong> on your lap (left hand = 2 even taps, right hand = 3 even taps) — physical embodiment locks polyrhythms into muscle memory.'
      },
      {
        title: 'Quick check',
        quiz: {
          prompt: 'How do musicians usually feel a 7/8 measure so it grooves effortlessly?',
          options: ['Count 1–7 robotically', 'Group it into twos & threes (e.g., 2+2+3)', 'Double the tempo', 'Play only whole notes'],
          answer: 1,
          explain: 'Asymmetric groupings like 2+2+3 or 3+2+2 turn odd meters into natural danceable pulses.'
        }
      }
    ]
  }
};
```

### `js/lessons.js`

```javascript
/**
 * Sonata — Merged Interactive Music Theory Lessons (48/48 handcrafted!)
 */

import { LESSONS_L1 } from './lessons-l1.js';
import { LESSONS_L2 } from './lessons-l2.js';
import { LESSONS_L3 } from './lessons-l3.js';

export const LESSON_CONTENT = {
  ...LESSONS_L1,
  ...LESSONS_L2,
  ...LESSONS_L3
};

/**
 * Returns the handcrafted multi-slide lesson for any roadmap topic.
 * Falls back gracefully only if an unknown custom topic is passed.
 */
export function getLessonForTopic(item) {
  if (LESSON_CONTENT[item.id]) return LESSON_CONTENT[item.id];
  return {
    duration: '2 min',
    slides: [
      {
        title: item.title,
        body: `<strong>Formula:</strong> ${item.form}<br><br>${item.desc}`,
        ...(item.play ? { audio: [{ label: '♪ Hear example', play: item.play }] } : {})
      },
      {
        title: 'Got it?',
        body: `When you can recognize <strong>${item.title}</strong> by ear, mark this lesson complete to earn XP.`
      }
    ]
  };
}
```

### `js/library.js`

```javascript
/**
 * Sonata — Library Deck Browser, Free-Play Piano & Add Card Dialog
 */

import { getState, saveState, showToast } from './store.js';
import { isCardDue, createDefaultStats } from './fsrs.js';
import { renderPiano } from './piano.js';
import { playItemAudio } from './study.js';

let searchQ = '';

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

export function renderLibrary() {
  const root = document.getElementById('view-library');
  if (!root) return;
  const state = getState();
  const cards = state.cards || [];
  const q = searchQ.trim().toLowerCase();
  const focusSearch = document.activeElement?.id === 'lib-search';
  const selPos = focusSearch ? document.activeElement.selectionStart : null;

  const byDeck = new Map();
  for (const c of cards) {
    if (!byDeck.has(c.deck)) byDeck.set(c.deck, []);
    byDeck.get(c.deck).push(c);
  }
  const filtered = cards.filter(c => !q || `${c.deck} ${c.front} ${c.back} ${c.desc || ''}`.toLowerCase().includes(q));

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Library</h2>
        <p>Browse your decks, test ideas on the piano, or add your own cards.</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" id="btn-lib-add">+ Add card</button>
    </div>

    <div class="deck-grid">
      ${[...byDeck.entries()].map(([deck, list]) => {
        const due = list.filter(c => isCardDue(c)).length;
        return `
          <article class="deck-card">
            <div class="deck-card-head">
              <strong>${esc(deck)}</strong>
              <span class="pill-tag ${due ? 'is-warm' : 'is-sage'}">${due ? `${due} due` : 'Caught up'}</span>
            </div>
            <p class="deck-card-meta">${list.length} ${list.length === 1 ? 'card' : 'cards'}</p>
          </article>
        `;
      }).join('')}
    </div>

    <section class="piano-sandbox-card">
      <div class="deck-card-head">
        <strong>Free-Play Piano</strong>
        <span class="deck-card-meta"><span class="piano-hint-desktop">Tap any key to listen (C4–B5)</span><span class="piano-hint-mobile">Swipe C4–B5 →</span></span>
      </div>
      <div id="library-piano-mount"></div>
    </section>

    <div class="lib-search-row">
      <input type="search" id="lib-search" value="${esc(searchQ)}" placeholder="Search flashcards…" aria-label="Search flashcards">
    </div>

    <div class="cards-list">
      ${filtered.length ? filtered.map(c => `
        <div class="card-row">
          <div class="card-row-main">
            <strong>${esc(c.front)}</strong>
            <span>${esc(c.back)}</span>
          </div>
          <div class="card-row-actions">
            ${c.play ? `<button type="button" class="icon-btn" data-lib-play="${esc(c.id)}" aria-label="Play audio">♪</button>` : ''}
            <button type="button" class="icon-btn" data-lib-del="${esc(c.id)}" aria-label="Delete card">×</button>
          </div>
        </div>
      `).join('') : '<div class="empty-msg">No flashcards match your search.</div>'}
    </div>
  `;

  renderPiano(root.querySelector('#library-piano-mount'), { startMidi: 60, octaves: 2 });

  root.querySelector('#btn-lib-add')?.addEventListener('click', openAddModal);
  root.querySelector('#lib-search')?.addEventListener('input', e => { searchQ = e.target.value; renderLibrary(); });
  root.querySelectorAll('[data-lib-play]').forEach(b => b.addEventListener('click', () => {
    const card = cards.find(c => c.id === b.getAttribute('data-lib-play'));
    if (card?.play) playItemAudio(card.play);
  }));
  root.querySelectorAll('[data-lib-del]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-lib-del');
    state.cards = state.cards.filter(c => c.id !== id);
    saveState();
    showToast('Card deleted', 'info');
    renderLibrary();
  }));

  if (focusSearch) {
    const inp = root.querySelector('#lib-search');
    if (inp) {
      inp.focus();
      if (selPos !== null) inp.setSelectionRange(selPos, selPos);
    }
  }
}

export function openAddModal() {
  document.getElementById('add-modal')?.classList.remove('hidden');
  document.getElementById('add-front')?.focus();
}

export function initAddModal() {
  const modal = document.getElementById('add-modal');
  const close = () => modal?.classList.add('hidden');
  document.getElementById('btn-close-add')?.addEventListener('click', close);
  modal?.addEventListener('click', e => { if (e.target === modal) close(); });
  document.getElementById('add-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const front = document.getElementById('add-front').value.trim();
    const back = document.getElementById('add-back').value.trim();
    const deck = document.getElementById('add-deck').value.trim() || 'Harmony';
    const desc = document.getElementById('add-desc').value.trim();
    if (!front || !back) return;
    const state = getState();
    state.cards.unshift({ id: `card-${Date.now()}`, deck, front, back, desc, stats: createDefaultStats() });
    saveState();
    e.target.reset();
    close();
    showToast(`Added to ${deck}`, 'success');
    renderLibrary();
  });
}
```

### `js/piano.js`

```javascript
/**
 * Sonata — Interactive Playable Piano Component (DOM + Web Audio)
 */

import { isBlackKey, midiToNoteName, pitchClass } from './theory.js';
import { playNote } from './audio.js';

/**
 * Renders an interactive piano inside `container`.
 * @param {HTMLElement} container
 * @param {object} options
 * @param {number} [options.startMidi=60]   Default C4
 * @param {number} [options.octaves=2]      Default 2 octaves (24 keys)
 * @param {number[]} [options.highlights=[]]
 * @param {number|null} [options.rootMidi=null]
 * @param {boolean} [options.interactive=false] Allows toggling keys as quiz answer
 * @param {Set<number>} [options.selected=new Set()]
 * @param {boolean} [options.showLabels=true]
 * @param {function} [options.onKeyPress]
 */
export function renderPiano(container, {
  startMidi = 60,
  octaves = 2,
  highlights = [],
  rootMidi = null,
  interactive = false,
  selected = new Set(),
  showLabels = true,
  onKeyPress = null
} = {}) {
  if (!container) return;
  const endMidi = startMidi + octaves * 12;
  const highlightSet = new Set(highlights);
  const whites = [];
  const blacks = [];

  for (let m = startMidi; m < endMidi; m++) {
    if (isBlackKey(m)) blacks.push(m);
    else whites.push(m);
  }

  const whiteWidthPct = 100 / whites.length;
  const blackWidthPct = whiteWidthPct * 0.62;

  // Map white midi -> index for exact black key positioning
  const whiteIndexByMidi = new Map(whites.map((m, i) => [m, i]));

  const whiteHtml = whites.map(m => {
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-white', isRoot ? 'is-root' : '', isHi ? 'is-highlight' : '', isSel ? 'is-selected' : ''].filter(Boolean).join(' ');
    const label = showLabels && (pitchClass(m) === 0 || isHi || isRoot || isSel)
      ? `<span class="piano-key-label">${midiToNoteName(m)}</span>`
      : '';
    return `<button type="button" class="${cls}" data-midi="${m}" aria-label="${midiToNoteName(m, { withOctave: true })}">${label}</button>`;
  }).join('');

  const blackHtml = blacks.map(m => {
    const prevWhiteIdx = whiteIndexByMidi.get(m - 1);
    const leftPct = (prevWhiteIdx + 1) * whiteWidthPct - blackWidthPct / 2;
    const isRoot = rootMidi !== null && m === rootMidi;
    const isHi = highlightSet.has(m);
    const isSel = selected.has(m);
    const cls = ['piano-key', 'is-black', isRoot ? 'is-root' : '', isHi ? 'is-highlight' : '', isSel ? 'is-selected' : ''].filter(Boolean).join(' ');
    const label = showLabels && (isHi || isRoot || isSel)
      ? `<span class="piano-key-label">${midiToNoteName(m)}</span>`
      : '';
    return `<button type="button" class="${cls}" data-midi="${m}" style="left:${leftPct.toFixed(3)}%;width:${blackWidthPct.toFixed(3)}%;" aria-label="${midiToNoteName(m, { withOctave: true })}">${label}</button>`;
  }).join('');

  container.innerHTML = `
    <div class="piano-scroll ${octaves >= 2 ? 'is-scrollable' : ''}">
      <div class="piano-shell" data-octaves="${octaves}" role="group" aria-label="Interactive piano keyboard">
        <div class="piano-whites">${whiteHtml}</div>
        <div class="piano-blacks">${blackHtml}</div>
      </div>
    </div>
  `;

  let lastPointerDownAt = 0;

  const triggerKey = (btn) => {
    const midi = Number(btn.getAttribute('data-midi'));
    playNote(midi, { duration: 0.75, velocity: 0.85 });
    btn.classList.add('is-pressed');
    setTimeout(() => btn.classList.remove('is-pressed'), 160);
    if (interactive) {
      if (selected.has(midi)) {
        selected.delete(midi);
        btn.classList.remove('is-selected');
      } else {
        selected.add(midi);
        btn.classList.add('is-selected');
      }
    }
    if (typeof onKeyPress === 'function') onKeyPress(midi, selected);
  };

  container.querySelectorAll('.piano-key').forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      // Ignore right/middle mouse clicks; respond immediately on touch/primary press
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      lastPointerDownAt = Date.now();
      triggerKey(btn);
    });
    // Support keyboard activation (Enter/Space) without double-firing after pointerdown
    btn.addEventListener('click', (e) => {
      if (e.detail !== 0 && Date.now() - lastPointerDownAt < 450) return;
      triggerKey(btn);
    });
  });
}
```

### `js/roadmap.js`

```javascript
/**
 * Sonata — Gamified Music Theory Roadmap + Interactive Lesson Player
 */

import { ROADMAP_CHAPTERS, ROADMAP_LEVEL_XP, ROADMAP_BY_ID, ALL_ROADMAP_ITEMS } from './data.js';
import { getLessonForTopic, LESSON_CONTENT } from './lessons.js';
import { samePitchClassSet, formatMidiList } from './theory.js';
import { calculateXP } from './xp.js';
import { getState, saveState, showToast } from './store.js';
import { playItemAudio } from './study.js';
import { renderPiano } from './piano.js';
import { renderStaffSVG } from './staff.js';

let activeLevel = 'L1';
let activeStatus = 'all';
let expanded = new Set();
let query = '';
let lastLevel = 1;

// Active Lesson Player state
let activeTopic = null;
let slideIdx = 0;
let quizPicked = null;
let pianoSelected = new Set();
let pianoResult = null;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

const LEVEL_NAMES = { L1: 'Foundations', L2: 'Intermediate', L3: 'Advanced', ALL: 'All' };

export function openTopicLesson(topicId) {
  const item = ROADMAP_BY_ID.get(topicId);
  if (!item) return;
  activeTopic = item;
  slideIdx = 0;
  quizPicked = null;
  pianoSelected = new Set();
  pianoResult = null;
  renderRoadmap();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export function getNextUnfinishedTopic() {
  const done = getState().roadmapDone || {};
  return ALL_ROADMAP_ITEMS.find(i => !done[i.id]) || ALL_ROADMAP_ITEMS[0];
}

function completeTopic(item) {
  const state = getState();
  const wasDone = Boolean(state.roadmapDone[item.id]);
  const prevLv = calculateXP(state).overall.level;
  const xpGain = ROADMAP_LEVEL_XP[item.level] || 25;
  if (!wasDone) {
    state.roadmapDone[item.id] = Date.now();
    saveState();
    const newLv = calculateXP(state).overall.level;
    showToast(newLv > prevLv ? `Level Up! Lv. ${newLv} (+${xpGain} XP)` : `Lesson complete! +${xpGain} XP`, 'success');
  } else {
    showToast(`Reviewed ${item.title}`, 'info');
  }
  activeTopic = null;
  renderRoadmap();
}

function renderLessonPlayer(root) {
  const lesson = getLessonForTopic(activeTopic);
  const slide = lesson.slides[slideIdx];
  const total = lesson.slides.length;
  const isLast = slideIdx === total - 1;
  const pct = Math.round(((slideIdx + 1) / total) * 100);
  const xpVal = ROADMAP_LEVEL_XP[activeTopic.level] || 25;

  let quizHtml = '';
  if (slide.quiz) {
    const answered = quizPicked !== null;
    quizHtml = `
      <p class="lp-quiz-prompt">${slide.quiz.prompt}</p>
      <div class="lp-quiz-options">
        ${slide.quiz.options.map((opt, i) => {
          let cls = '';
          if (answered) {
            if (i === slide.quiz.answer) cls = 'is-correct';
            else if (i === quizPicked) cls = 'is-wrong';
          }
          return `<button type="button" class="lp-opt ${cls}" data-lp-opt="${i}" ${answered ? 'disabled' : ''}>${esc(opt)}</button>`;
        }).join('')}
      </div>
      ${answered ? `<div class="feedback-bar is-${quizPicked === slide.quiz.answer ? 'correct' : 'wrong'}">${esc(quizPicked === slide.quiz.answer ? slide.quiz.explain : `Not quite — ${slide.quiz.explain}`)}</div>` : ''}
    `;
  }

  let pianoQuizHtml = '';
  if (slide.pianoQuiz) {
    const picked = [...pianoSelected].sort((a, b) => a - b);
    pianoQuizHtml = `
      <p class="lp-quiz-prompt">${slide.pianoQuiz.prompt}</p>
      <div id="lp-quiz-piano"></div>
      <div class="lab-selected-row">
        <span>Selected: <strong id="lp-selected-text">${picked.length ? formatMidiList(picked) : 'none yet'}</strong></span>
        <button type="button" class="btn-text" id="btn-lp-clear">Clear</button>
      </div>
      ${pianoResult ? `<div class="feedback-bar is-${pianoResult}">${esc(pianoResult === 'correct' ? slide.pianoQuiz.explain : `Try ${formatMidiList(slide.pianoQuiz.target)}.`)}</div>` : ''}
      <button type="button" class="btn btn-secondary btn-sm" id="btn-lp-check-piano">Check notes</button>
    `;
  }

  root.innerHTML = `
    <div class="lp-wrap">
      <div class="lp-top">
        <button type="button" class="btn-text" id="btn-lp-exit">← Roadmap</button>
        <div class="lp-progress-wrap">
          <div class="lp-progress-meta"><span>${LEVEL_NAMES[activeTopic.level]} · ${esc(activeTopic.title)}</span><span>${slideIdx + 1}/${total}</span></div>
          <div class="mini-progress"><div style="width:${pct}%"></div></div>
        </div>
        <span class="pill-tag is-sage">+${xpVal} XP</span>
      </div>

      <article class="lp-card">
        <h2 class="lp-title">${esc(slide.title)}</h2>
        ${slide.body ? `<p class="lp-body">${slide.body}</p>` : ''}

        ${slide.audio?.length ? `
          <div class="lp-audio-row">
            ${slide.audio.map((a, i) => `<button type="button" class="btn btn-secondary btn-sm" data-lp-audio="${i}">${esc(a.label)}</button>`).join('')}
          </div>
        ` : ''}

        ${slide.staff ? `<div class="lab-staff">${renderStaffSVG(slide.staff.midis, { stacked: slide.staff.stacked, width: 280, height: slide.staff.clef === 'grand' ? 156 : 112, clef: slide.staff.clef || 'treble', preferFlats: Boolean(slide.staff.preferFlats) })}</div>` : ''}
        ${slide.piano ? `<div class="lp-piano-wrap" id="lp-piano"></div>` : ''}
        ${slide.tip ? `<div class="lp-tip">${slide.tip}</div>` : ''}
        ${quizHtml}
        ${pianoQuizHtml}

        <div class="lp-footer">
          <button type="button" class="btn btn-secondary" id="btn-lp-prev" ${slideIdx === 0 ? 'disabled' : ''}>← Back</button>
          <div class="lp-dots">
            ${lesson.slides.map((_, i) => `<span class="lp-dot ${i === slideIdx ? 'active' : (i < slideIdx ? 'done' : '')}"></span>`).join('')}
          </div>
          <button type="button" class="btn btn-primary" id="btn-lp-next">${isLast ? `Complete (+${xpVal} XP)` : 'Continue →'}</button>
        </div>
      </article>
    </div>
  `;

  root.querySelector('#btn-lp-exit')?.addEventListener('click', () => { activeTopic = null; renderRoadmap(); });
  root.querySelector('#btn-lp-prev')?.addEventListener('click', () => {
    if (slideIdx > 0) {
      slideIdx--;
      quizPicked = null;
      pianoSelected.clear();
      pianoResult = null;
      renderRoadmap();
    }
  });
  root.querySelector('#btn-lp-next')?.addEventListener('click', () => {
    if (isLast) completeTopic(activeTopic);
    else {
      slideIdx++;
      quizPicked = null;
      pianoSelected.clear();
      pianoResult = null;
      renderRoadmap();
    }
  });

  root.querySelectorAll('[data-lp-audio]').forEach(btn => {
    btn.addEventListener('click', () => {
      const a = slide.audio[Number(btn.getAttribute('data-lp-audio'))];
      if (a?.play) playItemAudio(a.play);
    });
  });

  root.querySelectorAll('[data-lp-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      quizPicked = Number(btn.getAttribute('data-lp-opt'));
      renderRoadmap();
    });
  });

  if (slide.piano) {
    renderPiano(root.querySelector('#lp-piano'), slide.piano);
  }
  if (slide.pianoQuiz) {
    renderPiano(root.querySelector('#lp-quiz-piano'), {
      startMidi: 60,
      octaves: 1,
      interactive: true,
      selected: pianoSelected,
      rootMidi: 60,
      onKeyPress: () => {
        const el = root.querySelector('#lp-selected-text');
        const arr = [...pianoSelected].sort((a, b) => a - b);
        if (el) el.textContent = arr.length ? formatMidiList(arr) : 'none yet';
      }
    });
    root.querySelector('#btn-lp-clear')?.addEventListener('click', () => { pianoSelected.clear(); pianoResult = null; renderRoadmap(); });
    root.querySelector('#btn-lp-check-piano')?.addEventListener('click', () => {
      const ok = samePitchClassSet([...pianoSelected], slide.pianoQuiz.target);
      pianoResult = ok ? 'correct' : 'wrong';
      if (ok) playItemAudio({ kind: 'chord', midis: slide.pianoQuiz.target });
      renderRoadmap();
    });
  }
}

export function renderRoadmap() {
  const root = document.getElementById('view-roadmap');
  if (!root) return;

  if (activeTopic) {
    renderLessonPlayer(root);
    return;
  }

  const state = getState();
  const doneMap = state.roadmapDone || {};
  const { overall, tracks } = calculateXP(state);
  lastLevel = overall.level;
  const nextTopic = getNextUnfinishedTopic();

  const q = query.trim().toLowerCase();
  const chapters = ROADMAP_CHAPTERS.filter(ch => activeLevel === 'ALL' || ch.level === activeLevel);
  const focusSearch = document.activeElement?.id === 'rm-search';
  const selPos = focusSearch ? document.activeElement.selectionStart : null;

  const chapterHtml = chapters.map(ch => {
    const items = ch.items.filter(item => {
      const done = Boolean(doneMap[item.id]);
      if (activeStatus === 'todo' && done) return false;
      if (activeStatus === 'done' && !done) return false;
      if (!q) return true;
      return `${item.title} ${item.form} ${item.desc}`.toLowerCase().includes(q);
    });
    if (!items.length) return '';
    const chDone = ch.items.filter(i => doneMap[i.id]).length;
    const xpVal = ROADMAP_LEVEL_XP[ch.level] || 25;

    return `
      <article class="rm-chapter">
        <div class="rm-rail" aria-hidden="true">
          <span class="rm-node ${chDone === ch.items.length ? 'is-complete' : (chDone > 0 ? 'is-partial' : '')}"></span>
          <span class="rm-line"></span>
        </div>
        <div class="rm-chapter-body">
          <div class="rm-chapter-head">
            <div><span class="lv-pill lv-${ch.level.toLowerCase()}">${LEVEL_NAMES[ch.level]}</span><h3>${esc(ch.title)}</h3></div>
            <span class="rm-count">${chDone}/${ch.items.length}</span>
          </div>
          <div class="rm-list">
            ${items.map(item => {
              const done = Boolean(doneMap[item.id]);
              const open = expanded.has(item.id);
              const hasFull = Boolean(LESSON_CONTENT[item.id]);
              return `
                <div class="rm-row ${done ? 'is-done' : ''} ${open ? 'is-open' : ''}">
                  <div class="rm-row-main">
                    <button type="button" class="rm-check ${done ? 'checked' : ''}" data-rm-check="${esc(item.id)}" aria-label="Mark ${esc(item.title)} learned" aria-pressed="${done}">
                      ${done ? '✓' : ''}
                    </button>
                    <button type="button" class="rm-toggle" data-rm-open="${esc(item.id)}" aria-expanded="${open}">
                      <span class="rm-title">${esc(item.title)}</span>
                      <span class="rm-meta">
                        <span class="rm-xp ${done ? 'is-earned' : ''}">+${xpVal} XP</span>
                        <span class="rm-chev">⌄</span>
                      </span>
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm rm-learn-btn" data-rm-learn="${esc(item.id)}">${hasFull ? 'Learn' : 'Open'}</button>
                  </div>
                  ${open ? `
                    <div class="rm-detail">
                      <div class="rm-form">${esc(item.form)}</div>
                      <p>${esc(item.desc)}</p>
                      <div class="rm-detail-actions">
                        <button type="button" class="btn btn-primary btn-sm" data-rm-learn="${esc(item.id)}">Start interactive lesson →</button>
                        ${item.play ? `<button type="button" class="btn btn-secondary btn-sm" data-rm-play="${esc(item.id)}">♪ Hear example</button>` : ''}
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  root.innerHTML = `
    <div class="view-head">
      <div>
        <h2>Roadmap</h2>
        <p>Step-by-step interactive lessons from scratch. Earn XP across Ear, Theory, and Harmony.</p>
      </div>
      ${nextTopic ? `<button type="button" class="btn btn-primary btn-sm rm-next-btn" data-rm-learn="${esc(nextTopic.id)}"><span class="rm-next-label">Next: ${esc(nextTopic.title)}</span><span aria-hidden="true">→</span></button>` : ''}
    </div>

    <div class="xp-card">
      <div class="xp-top">
        <div class="xp-badge-wrap">
          <div class="xp-lv">Lv. ${overall.level}</div>
          <div>
            <div class="xp-rank">${esc(overall.rank)}</div>
            <div class="xp-sub">${overall.xp} total XP · ${overall.needed - overall.current} XP to Lv. ${overall.level + 1}</div>
          </div>
        </div>
        <div class="xp-nums"><strong>${overall.current}</strong> <span>/ ${overall.needed} XP</span></div>
      </div>
      <div class="xp-track is-hero"><div class="xp-fill" style="width:${overall.pct}%"></div></div>

      <div class="xp-tracks">
        <div class="track-card is-ear">
          <div class="track-head"><span><i></i>Ear</span><strong>Lv. ${tracks.ear.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.ear.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.ear.xp} XP</span><span>${tracks.ear.correct} drills</span></div>
        </div>
        <div class="track-card is-theory">
          <div class="track-head"><span><i></i>Theory</span><strong>Lv. ${tracks.theory.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.theory.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.theory.xp} XP</span><span>${tracks.theory.labLearned} lab · ${tracks.theory.reviewedCards} cards</span></div>
        </div>
        <div class="track-card is-harmony">
          <div class="track-head"><span><i></i>Harmony</span><strong>Lv. ${tracks.harmony.level}</strong></div>
          <div class="xp-track"><div class="xp-fill" style="width:${tracks.harmony.pct}%"></div></div>
          <div class="track-meta"><span>${tracks.harmony.xp} XP</span><span>${tracks.harmony.done}/${tracks.harmony.total} lessons</span></div>
        </div>
      </div>
    </div>

    <div class="rm-levels" role="tablist">
      ${['L1', 'L2', 'L3', 'ALL'].map(lv => {
        const d = lv === 'ALL' ? tracks.harmony.done : tracks.harmony[lv].done;
        const t = lv === 'ALL' ? tracks.harmony.total : tracks.harmony[lv].total;
        const p = Math.round((d / Math.max(1, t)) * 100);
        return `
          <button type="button" class="rm-lv-card lv-${lv.toLowerCase()} ${activeLevel === lv ? 'active' : ''}" data-rm-lv="${lv}">
            <div><strong>${LEVEL_NAMES[lv]}</strong><span>${d}/${t}</span></div>
            <div class="xp-track is-mini"><div class="xp-fill" style="width:${p}%"></div></div>
          </button>
        `;
      }).join('')}
    </div>

    <div class="rm-toolbar">
      <input type="search" id="rm-search" value="${esc(query)}" placeholder="Search scales, cadences, modes…" aria-label="Search roadmap">
      <div class="segmented-bar is-compact">
        ${['all', 'todo', 'done'].map(st => `<button type="button" class="seg-btn ${activeStatus === st ? 'active' : ''}" data-rm-st="${st}">${st === 'all' ? 'All' : (st === 'todo' ? 'To learn' : 'Learned')}</button>`).join('')}
      </div>
    </div>

    <div class="rm-timeline">${chapterHtml || '<div class="empty-msg">No topics match your search.</div>'}</div>
  `;

  root.querySelectorAll('[data-rm-lv]').forEach(b => b.addEventListener('click', () => { activeLevel = b.getAttribute('data-rm-lv'); renderRoadmap(); }));
  root.querySelectorAll('[data-rm-st]').forEach(b => b.addEventListener('click', () => { activeStatus = b.getAttribute('data-rm-st'); renderRoadmap(); }));
  root.querySelector('#rm-search')?.addEventListener('input', e => { query = e.target.value; renderRoadmap(); });
  root.querySelectorAll('[data-rm-learn]').forEach(b => b.addEventListener('click', () => openTopicLesson(b.getAttribute('data-rm-learn'))));
  root.querySelectorAll('[data-rm-open]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-rm-open');
    if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
    renderRoadmap();
  }));
  root.querySelectorAll('[data-rm-play]').forEach(b => b.addEventListener('click', () => {
    const item = ROADMAP_BY_ID.get(b.getAttribute('data-rm-play'));
    if (item?.play) playItemAudio(item.play);
  }));
  root.querySelectorAll('[data-rm-check]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-rm-check');
    const item = ROADMAP_BY_ID.get(id);
    if (!item) return;
    const wasDone = Boolean(state.roadmapDone[id]);
    const xpGain = ROADMAP_LEVEL_XP[item.level] || 25;
    if (wasDone) delete state.roadmapDone[id];
    else state.roadmapDone[id] = Date.now();
    saveState();
    const nextLv = calculateXP(state).overall.level;
    renderRoadmap();
    if (!wasDone) showToast(nextLv > lastLevel ? `Level Up! Lv. ${nextLv} (+${xpGain} XP)` : `+${xpGain} XP · ${item.title}`, 'success');
  }));

  if (focusSearch) {
    const inp = root.querySelector('#rm-search');
    if (inp) { inp.focus(); if (selPos !== null) inp.setSelectionRange(selPos, selPos); }
  }
}
```

### `js/staff.js`

```javascript
/**
 * Sonata — Crisp Inline SVG Musical Staff Renderer
 * Supports treble clef notes, stacked chords, accidentals, and ledger lines.
 */

const DIATONIC_BY_PC = [0, 0, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6]; // C=0, D=1, E=2, F=3, G=4, A=5, B=6
const ACCIDENTAL_SHARP = ['', '♯', '', '', '', '', '♯', '', '♯', '', '', ''];
const ACCIDENTAL_FLAT = ['', '', '', '♭', '', '', '', '', '', '', '♭', ''];

function midiToDiatonicStep(midi, preferFlats = false) {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  let letter = DIATONIC_BY_PC[pc];
  let acc = '';
  if (preferFlats && [1, 3, 6, 8, 10].includes(pc)) {
    letter = (letter + (pc === 3 || pc === 10 ? 0 : 1)) % 7;
    acc = '♭';
  } else if ([1, 3, 6, 8, 10].includes(pc)) {
    acc = pc === 3 ? '♭' : (pc === 10 ? '♭' : ACCIDENTAL_SHARP[pc]);
    if (pc === 3 || pc === 10) acc = ACCIDENTAL_FLAT[pc];
  }
  return { step: octave * 7 + letter, acc };
}

/**
 * Generates an inline SVG staff (treble, bass, or grand) containing the given MIDI notes.
 */
export function renderStaffSVG(midis = [], { width = 260, height = null, stacked = true, preferFlats = false, clef = 'treble' } = {}) {
  const lineGap = 10;
  const sorted = [...midis].sort((a, b) => a - b);

  function drawNotesOnStaff(list, bottomLineY, refStep, baseX, stepX) {
    const stepToY = step => bottomLineY - (step - refStep) * (lineGap / 2);
    let out = '';
    list.forEach((midi, idx) => {
      const { step, acc } = midiToDiatonicStep(midi, preferFlats);
      const y = stepToY(step);
      const cx = baseX + idx * stepX;

      for (let l = refStep - 2; l >= step; l -= 2) {
        const ly = stepToY(l);
        out += `<line x1="${cx - 11}" y1="${ly}" x2="${cx + 11}" y2="${ly}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>`;
      }
      for (let l = refStep + 10; l <= step; l += 2) {
        const ly = stepToY(l);
        out += `<line x1="${cx - 11}" y1="${ly}" x2="${cx + 11}" y2="${ly}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>`;
      }
      if (acc) {
        out += `<text x="${cx - 14}" y="${y + 4.5}" font-size="14" font-weight="600" fill="currentColor" text-anchor="middle">${acc}</text>`;
      }
      out += `<ellipse cx="${cx}" cy="${y}" rx="6.6" ry="4.7" transform="rotate(-16 ${cx} ${y})" fill="currentColor"/>`;
    });
    return out;
  }

  function drawFiveLines(bottomLineY, x1 = 16) {
    let lines = '';
    for (let i = 0; i < 5; i++) {
      const y = bottomLineY - i * lineGap;
      lines += `<line x1="${x1}" y1="${y}" x2="${width - 16}" y2="${y}" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.2"/>`;
    }
    return lines;
  }

  if (clef === 'grand') {
    const h = height || 156;
    const trebleBottomY = 64;
    const bassBottomY = 128;
    const trebleRef = 30; // E4
    const bassRef = 18;   // G2 (bottom line of bass clef -> G2 = 2*7 + 4 = 18)
    const baseX = stacked ? width / 2 + 14 : 80;
    const stepX = stacked ? 0 : Math.min(36, (width - 110) / Math.max(1, sorted.length - 1));

    const trebleNotes = sorted.filter(m => m >= 60);
    const bassNotes = sorted.filter(m => m < 60);

    const brace = `<line x1="20" y1="${trebleBottomY - 40}" x2="20" y2="${bassBottomY}" stroke="currentColor" stroke-opacity="0.45" stroke-width="2"/>`;
    const trebleGlyph = `<text x="27" y="${trebleBottomY - 2}" font-size="44" fill="currentColor" fill-opacity="0.72" font-family="Georgia, 'Times New Roman', serif">𝄞</text>`;
    const bassGlyph = `<text x="27" y="${bassBottomY - 4}" font-size="38" fill="currentColor" fill-opacity="0.72" font-family="Georgia, 'Times New Roman', serif">𝄢</text>`;

    return `
      <svg class="staff-svg" viewBox="0 0 ${width} ${h}" width="100%" style="max-width:${width}px;height:auto;" aria-label="Grand staff notation">
        ${drawFiveLines(trebleBottomY, 20)}
        ${drawFiveLines(bassBottomY, 20)}
        ${brace}
        ${trebleGlyph}
        ${bassGlyph}
        ${drawNotesOnStaff(trebleNotes, trebleBottomY, trebleRef, baseX, stepX)}
        ${drawNotesOnStaff(bassNotes, bassBottomY, bassRef, baseX, stepX)}
      </svg>
    `;
  }

  const h = height || 112;
  const bottomLineY = 74;
  const isBass = clef === 'bass';
  const refStep = isBass ? 18 : 30; // G2 for bass clef, E4 for treble clef
  const baseX = stacked ? width / 2 + 10 : 78;
  const stepX = stacked ? 0 : Math.min(40, (width - 110) / Math.max(1, sorted.length - 1));
  const glyph = isBass
    ? `<text x="24" y="${bottomLineY - 5}" font-size="40" fill="currentColor" fill-opacity="0.72" font-family="Georgia, 'Times New Roman', serif">𝄢</text>`
    : `<text x="26" y="${bottomLineY - 2}" font-size="44" fill="currentColor" fill-opacity="0.72" font-family="Georgia, 'Times New Roman', serif">𝄞</text>`;

  return `
    <svg class="staff-svg" viewBox="0 0 ${width} ${h}" width="100%" style="max-width:${width}px;height:auto;" aria-label="${isBass ? 'Bass clef' : 'Treble clef'} staff notation">
      ${drawFiveLines(bottomLineY)}
      ${glyph}
      ${drawNotesOnStaff(sorted, bottomLineY, refStep, baseX, stepX)}
    </svg>
  `;
}
```

### `js/store.js`

```javascript
/**
 * Sonata — Persisted Local State & Toast Utility
 */

import { STARTER_CARDS } from './data.js';
import { createDefaultStats } from './fsrs.js';

const KEY = 'sonata_state_v1';

function defaultState() {
  return {
    theme: 'light',
    cards: STARTER_CARDS.map(c => ({ ...c, stats: createDefaultStats() })),
    history: {}, // YYYY-MM-DD -> count
    labProgress: {}, // id -> { stage, nextReview, streak }
    roadmapDone: {}, // id -> timestamp
    earStats: { correct: 0, total: 0, streak: 0, bestStreak: 0 }
  };
}

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function getState() {
  return state;
}

export function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  for (const cb of listeners) cb(state);
}

export function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordReviewCount() {
  const key = getTodayKey();
  state.history[key] = (state.history[key] || 0) + 1;
}

export function calculateStreak(history = state.history) {
  let streak = 0;
  const d = new Date();
  const todayKey = getTodayKey(d);
  if (!history[todayKey]) d.setDate(d.getDate() - 1);
  while (history[getTodayKey(d)] > 0) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 220);
  }, 2400);
}
```

### `js/study.js`

```javascript
/**
 * Sonata — Today Hub & FSRS Flashcard Study Session (with Web Audio + Staff + Piano)
 */

import { getState, saveState, getTodayKey, recordReviewCount, calculateStreak, showToast } from './store.js';
import { isCardDue, isCardNew, scheduleCard, formatIntervalLabel } from './fsrs.js';
import { playInterval, playChord, playScale, playProgression, playRhythm, playScaleDegree, stopAllAudio } from './audio.js';
import { renderStaffSVG } from './staff.js';
import { renderPiano } from './piano.js';
import { getNextUnfinishedTopic, openTopicLesson } from './roadmap.js';

let studying = false;
let sessionCards = [];
let idx = 0;
let flipped = false;
let selectedDeck = 'all';

export function playItemAudio(play) {
  if (!play) return;
  stopAllAudio();
  if (play.kind === 'interval') playInterval(play.midis, { melodic: true });
  else if (play.kind === 'chord') playChord(play.midis);
  else if (play.kind === 'scale') playScale(play.midis);
  else if (play.kind === 'progression') playProgression(play.chords);
  else if (play.kind === 'rhythm') playRhythm(play.pattern, { bpm: play.bpm || 108, subdivision: play.subdivision || 1 });
  else if (play.kind === 'degree') playScaleDegree(play.rootMidi || 60, play.semitones || 0);
}

function getScopedCards() {
  const cards = getState().cards || [];
  return selectedDeck === 'all' ? cards : cards.filter(c => c.deck === selectedDeck);
}

export function startStudy(practice = false) {
  const scoped = getScopedCards();
  const due = scoped.filter(c => isCardDue(c));
  const pool = practice ? scoped : due;
  if (!pool.length) {
    showToast('No cards due right now!', 'info');
    return;
  }
  sessionCards = pool.slice(0, practice ? pool.length : 10);
  idx = 0;
  flipped = false;
  studying = true;
  renderToday();
}

export function exitStudy() {
  stopAllAudio();
  studying = false;
  sessionCards = [];
  idx = 0;
  flipped = false;
  renderToday();
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

export function renderToday() {
  const root = document.getElementById('view-today');
  if (!root) return;
  const state = getState();
  const scoped = getScopedCards();
  const due = scoped.filter(c => isCardDue(c));
  const newCount = scoped.filter(c => isCardNew(c)).length;
  const decks = ['all', ...new Set((state.cards || []).map(c => c.deck))];

  // Update sidebar/mobile due badge
  const badge = document.getElementById('nav-due-badge');
  const allDue = (state.cards || []).filter(c => isCardDue(c)).length;
  if (badge) {
    badge.textContent = String(allDue);
    badge.classList.toggle('hidden', allDue === 0);
  }

  if (studying && sessionCards[idx]) {
    const card = sessionCards[idx];
    const pct = Math.round((idx / Math.max(1, sessionCards.length)) * 100);
    const hasNotes = card.play?.midis?.length > 0;
    const isChordOrInterval = card.play?.kind === 'chord' || card.play?.kind === 'interval';

    root.innerHTML = `
      <div class="study-wrap">
        <div class="study-top">
          <button type="button" class="btn-text" id="btn-exit-study">← Today</button>
          <div class="study-progress-wrap">
            <span>${idx + 1} of ${sessionCards.length}</span>
            <div class="mini-progress"><div style="width:${pct}%"></div></div>
          </div>
          ${card.play ? `<button type="button" class="icon-btn" id="btn-study-play" title="Play audio" aria-label="Play audio">♪</button>` : '<span></span>'}
        </div>

        <article class="study-card ${flipped ? 'is-flipped' : ''}" id="study-card-face">
          <div class="study-card-meta">
            <span class="pill-tag">${esc(card.deck)}</span>
            <span class="pill-tag is-soft">${flipped ? 'Answer' : 'Question'}</span>
          </div>

          <div class="study-card-body">
            ${!flipped ? `
              <div class="study-front-text">${esc(card.front)}</div>
              ${hasNotes && card.play.kind !== 'scale' ? `<div class="study-visual-staff">${renderStaffSVG(card.play.midis, { stacked: card.play.kind === 'chord', width: 240, height: 106 })}</div>` : ''}
            ` : `
              <div class="study-back-text">${esc(card.back)}</div>
              ${card.desc ? `<p class="study-desc">${esc(card.desc)}</p>` : ''}
              ${hasNotes && isChordOrInterval ? `<div class="study-piano-mini" id="study-piano-mount"></div>` : ''}
            `}
          </div>
        </article>

        <div class="study-controls">
          ${!flipped ? `
            <button type="button" class="btn btn-primary btn-cta-full" id="btn-reveal">Show answer</button>
          ` : `
            <div class="grade-grid">
              <button type="button" class="grade-btn is-again" data-rate="1"><span>Again</span><small>${formatIntervalLabel(card, 1)}</small></button>
              <button type="button" class="grade-btn is-hard" data-rate="2"><span>Hard</span><small>${formatIntervalLabel(card, 2)}</small></button>
              <button type="button" class="grade-btn is-good" data-rate="3"><span>Good</span><small>${formatIntervalLabel(card, 3)}</small></button>
              <button type="button" class="grade-btn is-easy" data-rate="4"><span>Easy</span><small>${formatIntervalLabel(card, 4)}</small></button>
            </div>
          `}
        </div>
      </div>
    `;

    root.querySelector('#btn-exit-study')?.addEventListener('click', exitStudy);
    root.querySelector('#btn-study-play')?.addEventListener('click', () => playItemAudio(card.play));
    root.querySelector('#btn-reveal')?.addEventListener('click', () => {
      flipped = true;
      renderToday();
      playItemAudio(card.play);
    });
    root.querySelector('#study-card-face')?.addEventListener('click', e => {
      if (e.target.closest('.piano-key')) return;
      if (!flipped) {
        flipped = true;
        renderToday();
        playItemAudio(card.play);
      }
    });
    root.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rating = Number(btn.getAttribute('data-rate'));
        const nextStats = scheduleCard(card, rating);
        card.stats = nextStats;
        recordReviewCount();
        saveState();
        if (rating === 1) sessionCards.push(card);
        idx++;
        flipped = false;
        if (idx >= sessionCards.length) {
          showToast('Session complete! +XP earned', 'success');
          exitStudy();
        } else {
          renderToday();
        }
      });
    });

    if (flipped && hasNotes && isChordOrInterval) {
      const mount = root.querySelector('#study-piano-mount');
      if (mount) {
        const minM = Math.min(...card.play.midis);
        const maxM = Math.max(...card.play.midis);
        const startMidi = minM < 60 ? 48 : 60;
        const octaves = maxM < startMidi + 12 ? 1 : 2;
        renderPiano(mount, {
          startMidi,
          octaves,
          highlights: card.play.midis,
          rootMidi: card.play.midis[0]
        });
      }
    }
    return;
  }

  const reviewedToday = state.history?.[getTodayKey()] || 0;
  const streak = calculateStreak(state.history);
  const estMin = Math.max(1, Math.round(due.length * 0.25));
  const nextTopic = getNextUnfinishedTopic();

  root.innerHTML = `
    <div class="today-wrap">
      <div class="today-intro">
        <h2>Today</h2>
        <p>A little ear &amp; theory practice, every day.</p>
      </div>

      <div class="hero-stack">
        <div class="stack-edge edge-2" aria-hidden="true"></div>
        <div class="stack-edge edge-1" aria-hidden="true"></div>
        <article class="hero-card">
          <div class="deck-pill-row">
            <select id="today-deck-select" class="deck-select-pill" aria-label="Deck to study">
              ${decks.map(d => `<option value="${esc(d)}" ${d === selectedDeck ? 'selected' : ''}>${d === 'all' ? 'All decks' : esc(d)}</option>`).join('')}
            </select>
          </div>

          <div class="hero-metric">
            <span class="hero-num ${due.length === 0 ? 'is-done' : ''}">${due.length === 0 ? '✓' : due.length}</span>
            <span class="hero-label">${due.length === 0 ? 'All caught up' : (due.length === 1 ? 'card ready' : 'cards ready')}</span>
          </div>
          <p class="hero-sub">${due.length === 0 ? 'All scheduled reviews completed for today' : `${Math.min(newCount, due.length)} new · ${Math.max(0, due.length - newCount)} review · ~${estMin} min`}</p>

          <button type="button" class="btn btn-primary btn-cta-hero" id="btn-start-today">
            ${due.length ? 'Start reviewing' : 'Practice all cards'}
          </button>
          ${due.length ? `<button type="button" class="btn-quiet" id="btn-practice-today">Practice without affecting schedule</button>` : ''}
        </article>
      </div>

      <div class="calm-footer">
        <span>Reviewed: <strong>${reviewedToday}</strong></span>
        <span class="sep">·</span>
        <span>Streak: <strong>${streak} ${streak === 1 ? 'day' : 'days'}</strong></span>
        <span class="sep">·</span>
        <span>Library: <strong>${(state.cards || []).length}</strong></span>
      </div>

      ${nextTopic ? `
        <button type="button" class="today-next-lesson" id="btn-today-next-lesson">
          <span>
            <span class="today-next-kicker">Continue lesson · +${nextTopic.level === 'L3' ? 50 : (nextTopic.level === 'L2' ? 35 : 25)} XP</span>
            <span class="today-next-title">${esc(nextTopic.title)}</span>
          </span>
          <span class="today-next-arrow">→</span>
        </button>
      ` : ''}
    </div>
  `;

  root.querySelector('#today-deck-select')?.addEventListener('change', e => {
    selectedDeck = e.target.value;
    renderToday();
  });
  root.querySelector('#btn-start-today')?.addEventListener('click', () => startStudy(due.length === 0));
  root.querySelector('#btn-practice-today')?.addEventListener('click', () => startStudy(true));
  root.querySelector('#btn-today-next-lesson')?.addEventListener('click', () => {
    if (!nextTopic) return;
    document.querySelector('[data-view="view-roadmap"]')?.click();
    openTopicLesson(nextTopic.id);
  });
}

export function isStudying() {
  return studying;
}
```

### `js/theory.js`

```javascript
/**
 * Sonata — Core Music Theory Engine
 */

export const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const INTERVALS = [
  { id: 'm2', semitones: 1, short: 'm2', name: 'Minor 2nd', song: 'Jaws theme', feel: 'Tense, biting half-step' },
  { id: 'M2', semitones: 2, short: 'M2', name: 'Major 2nd', song: 'Happy Birthday', feel: 'Gentle step forward' },
  { id: 'm3', semitones: 3, short: 'm3', name: 'Minor 3rd', song: 'Greensleeves', feel: 'Wistful, warm sadness' },
  { id: 'M3', semitones: 4, short: 'M3', name: 'Major 3rd', song: 'When the Saints', feel: 'Bright, settled, sunny' },
  { id: 'P4', semitones: 5, short: 'P4', name: 'Perfect 4th', song: 'Here Comes the Bride', feel: 'Open, expectant, noble' },
  { id: 'TT', semitones: 6, short: 'TT', name: 'Tritone', song: 'The Simpsons', feel: 'Unstable, restless pull' },
  { id: 'P5', semitones: 7, short: 'P5', name: 'Perfect 5th', song: 'Star Wars', feel: 'Hollow, powerful, heroic' },
  { id: 'm6', semitones: 8, short: 'm6', name: 'Minor 6th', song: 'Love Story', feel: 'Longing, cinematic' },
  { id: 'M6', semitones: 9, short: 'M6', name: 'Major 6th', song: 'My Bonnie', feel: 'Sweet, soaring, nostalgic' },
  { id: 'm7', semitones: 10, short: 'm7', name: 'Minor 7th', song: 'Somewhere (WSS)', feel: 'Bluesy, jazzy openness' },
  { id: 'M7', semitones: 11, short: 'M7', name: 'Major 7th', song: 'Take On Me', feel: 'Dreamy, aching tension' },
  { id: 'P8', semitones: 12, short: 'P8', name: 'Octave', song: 'Somewhere Over the Rainbow', feel: 'Pure unity, same note higher' }
];

export const CHORD_TYPES = [
  { id: 'maj', short: 'Maj', name: 'Major Triad', symbol: '', intervals: [0, 4, 7], feel: 'Bright, stable, resolved' },
  { id: 'min', short: 'min', name: 'Minor Triad', symbol: 'm', intervals: [0, 3, 7], feel: 'Reflective, mellow, tender' },
  { id: 'dim', short: 'dim', name: 'Diminished Triad', symbol: '°', intervals: [0, 3, 6], feel: 'Tense, squeezed, dramatic' },
  { id: 'aug', short: 'aug', name: 'Augmented Triad', symbol: '+', intervals: [0, 4, 8], feel: 'Floating, surreal, suspended' },
  { id: 'sus2', short: 'sus2', name: 'Suspended 2nd', symbol: 'sus2', intervals: [0, 2, 7], feel: 'Airy, modern, open' },
  { id: 'sus4', short: 'sus4', name: 'Suspended 4th', symbol: 'sus4', intervals: [0, 5, 7], feel: 'Anticipatory, pulling down to 3rd' },
  { id: 'maj7', short: 'Maj7', name: 'Major 7th', symbol: 'maj7', intervals: [0, 4, 7, 11], feel: 'Lush, dreamy, nostalgic' },
  { id: '7', short: 'Dom7', name: 'Dominant 7th', symbol: '7', intervals: [0, 4, 7, 10], feel: 'Bluesy pull wanting resolution' },
  { id: 'min7', short: 'min7', name: 'Minor 7th', symbol: 'm7', intervals: [0, 3, 7, 10], feel: 'Smooth, warm, soulful' },
  { id: 'm7b5', short: 'ø7', name: 'Half-Diminished 7th', symbol: 'm7♭5', intervals: [0, 3, 6, 10], feel: 'Noir, bittersweet jazz tension' },
  { id: 'dim7', short: '°7', name: 'Diminished 7th', symbol: '°7', intervals: [0, 3, 6, 9], feel: 'Symmetrical, suspenseful pull' }
];

export const SCALES = [
  { id: 'major', name: 'Major (Ionian)', intervals: [0, 2, 4, 5, 7, 9, 11, 12], pattern: 'W–W–H–W–W–W–H', feel: 'Bright, classic home base' },
  { id: 'minor', name: 'Natural Minor (Aeolian)', intervals: [0, 2, 3, 5, 7, 8, 10, 12], pattern: 'W–H–W–W–H–W–W', feel: 'Expressive, poignant, calm' },
  { id: 'pent-maj', name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9, 12], pattern: '5-note bright scale', feel: 'Joyful, effortless melody' },
  { id: 'pent-min', name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10, 12], pattern: '5-note blues/rock base', feel: 'Groovy, vocal, universal' },
  { id: 'dorian', name: 'Dorian Mode', intervals: [0, 2, 3, 5, 7, 9, 10, 12], pattern: 'Minor with raised 6th', feel: 'Cool, jazzy, hopeful minor' },
  { id: 'phrygian', name: 'Phrygian Mode', intervals: [0, 1, 3, 5, 7, 8, 10, 12], pattern: 'Minor with flat 2nd', feel: 'Dark, Spanish, exotic pull' },
  { id: 'lydian', name: 'Lydian Mode', intervals: [0, 2, 4, 6, 7, 9, 11, 12], pattern: 'Major with raised 4th', feel: 'Dreamy, floating wonder' },
  { id: 'mixolydian', name: 'Mixolydian Mode', intervals: [0, 2, 4, 5, 7, 9, 10, 12], pattern: 'Major with flat 7th', feel: 'Sunny, rock, laid-back' },
  { id: 'locrian', name: 'Locrian Mode', intervals: [0, 1, 3, 5, 6, 8, 10, 12], pattern: 'Minor with ♭2 & ♭5', feel: 'Unstable, shadowy tension' },
  { id: 'harmonic', name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11, 12], pattern: 'Minor with raised 7th', feel: 'Dramatic, classical pull' },
  { id: 'melodic', name: 'Melodic Minor', intervals: [0, 2, 3, 5, 7, 9, 11, 12], pattern: 'Minor with ♮6 & ♮7', feel: 'Sleek jazz & film color' },
  { id: 'whole-tone', name: 'Whole-Tone Scale', intervals: [0, 2, 4, 6, 8, 10, 12], pattern: 'All whole steps', feel: 'Floating, dreamlike blur' },
  { id: 'octatonic', name: 'Diminished (Octatonic)', intervals: [0, 2, 3, 5, 6, 8, 9, 11, 12], pattern: 'Alternating W–H steps', feel: 'Symmetrical jazz tension' },
  { id: 'harmonic-maj', name: 'Harmonic Major', intervals: [0, 2, 4, 5, 7, 8, 11, 12], pattern: 'Major with ♭6', feel: 'Bittersweet orchestral glow' }
];

export const SCALE_DEGREES = [
  { id: '1', label: '1 (Do)', semitones: 0, feel: 'Pure rest — home base' },
  { id: '2', label: '2 (Re)', semitones: 2, feel: 'Gentle lift wanting to step back to 1' },
  { id: 'b3', label: '♭3 (Me)', semitones: 3, feel: 'Warm, reflective minor color' },
  { id: '3', label: '3 (Mi)', semitones: 4, feel: 'Bright, settled major color' },
  { id: '4', label: '4 (Fa)', semitones: 5, feel: 'Expectant lean downward toward 3' },
  { id: '5', label: '5 (Sol)', semitones: 7, feel: 'Strong, open pillar of stability' },
  { id: 'b6', label: '♭6 (Le)', semitones: 8, feel: 'Sighing, poignant pull down to 5' },
  { id: '6', label: '6 (La)', semitones: 9, feel: 'Sweet, singing warmth' },
  { id: 'b7', label: '♭7 (Te)', semitones: 10, feel: 'Soulful, bluesy mixolydian lift' },
  { id: '7', label: '7 (Ti)', semitones: 11, feel: 'Magnetic half-step pull up to 1' }
];

export const KEY_SIGNATURES = [
  { key: 'C', sharps: 0, flats: 0, acc: 'None', relative: 'Am' },
  { key: 'G', sharps: 1, flats: 0, acc: 'F♯', relative: 'Em' },
  { key: 'D', sharps: 2, flats: 0, acc: 'F♯ C♯', relative: 'Bm' },
  { key: 'A', sharps: 3, flats: 0, acc: 'F♯ C♯ G♯', relative: 'F♯m' },
  { key: 'E', sharps: 4, flats: 0, acc: 'F♯ C♯ G♯ D♯', relative: 'C♯m' },
  { key: 'B', sharps: 5, flats: 0, acc: 'F♯ C♯ G♯ D♯ A♯', relative: 'G♯m' },
  { key: 'F', sharps: 0, flats: 1, acc: 'B♭', relative: 'Dm' },
  { key: 'Bb', sharps: 0, flats: 2, acc: 'B♭ E♭', relative: 'Gm' },
  { key: 'Eb', sharps: 0, flats: 3, acc: 'B♭ E♭ A♭', relative: 'Cm' },
  { key: 'Ab', sharps: 0, flats: 4, acc: 'B♭ E♭ A♭ D♭', relative: 'Fm' },
  { key: 'Db', sharps: 0, flats: 5, acc: 'B♭ E♭ A♭ D♭ G♭', relative: 'B♭m' },
  { key: 'Gb', sharps: 0, flats: 6, acc: 'B♭ E♭ A♭ D♭ G♭ C♭', relative: 'E♭m' }
];

export const INTERVAL_BY_ID = new Map(INTERVALS.map(i => [i.id, i]));
export const CHORD_BY_ID = new Map(CHORD_TYPES.map(c => [c.id, c]));
export const SCALE_BY_ID = new Map(SCALES.map(s => [s.id, s]));

export function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function midiToNoteName(midi, { preferFlats = false, withOctave = false } = {}) {
  const pc = ((midi % 12) + 12) % 12;
  const name = (preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES_SHARP)[pc];
  if (!withOctave) return name;
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

export function pitchClass(midi) {
  return ((midi % 12) + 12) % 12;
}

export function isBlackKey(midi) {
  return [1, 3, 6, 8, 10].includes(pitchClass(midi));
}

export function buildChord(rootMidi, chordId = 'maj') {
  const chord = CHORD_BY_ID.get(chordId) || CHORD_TYPES[0];
  return chord.intervals.map(semi => rootMidi + semi);
}

export function buildInterval(rootMidi, intervalId = 'P5') {
  const interval = INTERVAL_BY_ID.get(intervalId) || INTERVALS[6];
  return [rootMidi, rootMidi + interval.semitones];
}

export function buildScale(rootMidi, scaleId = 'major') {
  const scale = SCALE_BY_ID.get(scaleId) || SCALES[0];
  return scale.intervals.map(semi => rootMidi + semi);
}

export function samePitchClassSet(selectedMidis = [], targetMidis = []) {
  const a = new Set(selectedMidis.map(pitchClass));
  const b = new Set(targetMidis.map(pitchClass));
  if (a.size !== b.size) return false;
  for (const pc of b) if (!a.has(pc)) return false;
  return true;
}

export function formatMidiList(midis = [], preferFlats = false) {
  return midis.map(m => midiToNoteName(m, { preferFlats })).join(' – ');
}

export function transposeMidis(midis = [], semitones = 0) {
  return midis.map(m => m + semitones);
}
```

### `js/xp.js`

```javascript
/**
 * Sonata — Unified XP, Leveling & 3 Separate Skill Tracks (Ear, Theory, Harmony)
 */

import { getState } from './store.js';
import { LAB_CURRICULUM, ALL_ROADMAP_ITEMS, ROADMAP_LEVEL_XP } from './data.js';

const RANKS = [
  [1, 'Listener'],
  [3, 'Student'],
  [5, 'Performer'],
  [8, 'Arranger'],
  [12, 'Composer'],
  [17, 'Virtuoso'],
  [24, 'Maestro']
];

export function computeLevel(xp = 0, step = 45) {
  const clean = Math.max(0, Math.floor(xp));
  const level = Math.floor(Math.sqrt(clean / step)) + 1;
  const floorXp = (level - 1) * (level - 1) * step;
  const nextXp = level * level * step;
  const current = clean - floorXp;
  const needed = Math.max(1, nextXp - floorXp);
  const pct = Math.min(100, Math.round((current / needed) * 100));
  return { xp: clean, level, current, needed, pct };
}

export function getRank(level = 1) {
  let name = 'Listener';
  for (const [min, title] of RANKS) if (level >= min) name = title;
  return name;
}

export function calculateXP(state = getState()) {
  // 1. Ear Track (from Ear Training correct answers & streaks)
  const ear = state.earStats || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
  const earXp = ear.correct * 12 + Math.min(ear.bestStreak || 0, 25) * 5;

  // 2. Theory Track (from Theory Lab stages + FSRS card reviews)
  let labLearned = 0;
  let theoryXp = 0;
  for (const item of LAB_CURRICULUM) {
    const stage = state.labProgress?.[item.id]?.stage || 0;
    if (stage >= 2) {
      labLearned++;
      theoryXp += 25 + (stage - 2) * 15;
    }
  }
  let reviewedCards = 0;
  for (const c of state.cards || []) {
    const reps = c.stats?.reps || 0;
    if (reps > 0) {
      reviewedCards++;
      theoryXp += Math.min(reps, 5) * 6;
    }
  }

  // 3. Harmony Track (from checked Roadmap points)
  let harmonyXp = 0;
  const counts = { total: ALL_ROADMAP_ITEMS.length, done: 0, L1: { done: 0, total: 0 }, L2: { done: 0, total: 0 }, L3: { done: 0, total: 0 } };
  for (const item of ALL_ROADMAP_ITEMS) {
    counts[item.level].total++;
    if (state.roadmapDone?.[item.id]) {
      counts[item.level].done++;
      counts.done++;
      harmonyXp += ROADMAP_LEVEL_XP[item.level] || 25;
    }
  }

  const totalXp = earXp + theoryXp + harmonyXp;
  const overall = computeLevel(totalXp, 50);

  return {
    overall: { ...overall, rank: getRank(overall.level) },
    tracks: {
      ear: { ...computeLevel(earXp, 35), correct: ear.correct, total: ear.total, bestStreak: ear.bestStreak || 0 },
      theory: { ...computeLevel(theoryXp, 40), labLearned, reviewedCards },
      harmony: { ...computeLevel(harmonyXp, 35), ...counts }
    }
  };
}
```

### `manifest.json`

```json
{
  "name": "Sonata — Music Theory & Ear Training",
  "short_name": "Sonata",
  "description": "Calm offline-first music theory learning with FSRS flashcards, interactive piano, ear training, and a gamified roadmap.",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#F7F6F2",
  "theme_color": "#F7F6F2",
  "orientation": "portrait-primary",
  "categories": ["education", "music"],
  "icons": [
    {
      "src": "icons/icon-192.png",
      "type": "image/png",
      "sizes": "192x192",
      "purpose": "any maskable"
    },
    {
      "src": "icons/icon-512.png",
      "type": "image/png",
      "sizes": "512x512",
      "purpose": "any maskable"
    },
    {
      "src": "favicon.svg",
      "type": "image/svg+xml",
      "sizes": "any"
    }
  ]
}
```

### `package.json`

```json
{
  "name": "sonata",
  "version": "1.0.0",
  "description": "Offline-first Music Theory learning app with FSRS flashcards, interactive piano, Web Audio ear training, and gamified roadmap.",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "test": "node --test test/*.test.js",
    "check": "node --test test/*.test.js"
  },
  "engines": {
    "node": ">=20.0.0"
  }
}
```

### `server.js`

```javascript
import http from 'node:http';
import { stat, realpath } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};
const ROOT_FILES = new Set(['index.html', 'style.css', 'favicon.svg', 'manifest.json']);
const PUBLIC_DIRS = new Set(['js', 'icons']);

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; frame-src 'none'"
  );
  const reply = (status, text) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
  };
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    reply(405, 'Method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    reply(400, 'Invalid URL');
    return;
  }
  if (pathname.includes('\0') || pathname.includes('\\')) {
    reply(400, 'Invalid path');
    return;
  }
  const rel = pathname === '/' ? 'index.html' : pathname.slice(1);
  const parts = rel.split('/');
  if (parts.some(p => p.startsWith('.')) || (!ROOT_FILES.has(rel) && !PUBLIC_DIRS.has(parts[0]))) {
    reply(404, 'Not found');
    return;
  }
  const ext = path.extname(rel).toLowerCase();
  if (!MIME[ext]) {
    reply(404, 'Not found');
    return;
  }
  try {
    const actual = await realpath(path.resolve(rootDir, rel));
    if (!actual.startsWith(rootDir + path.sep)) {
      reply(403, 'Forbidden');
      return;
    }
    const info = await stat(actual);
    if (!info.isFile()) {
      reply(404, 'Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext],
      'Content-Length': info.size,
      'Cache-Control': 'no-cache'
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(actual).pipe(res);
  } catch {
    reply(404, 'Not found');
  }
});

const port = Number(process.argv.slice(2).find(v => /^\d+$/.test(v)) || 8084);
server.listen(port, '127.0.0.1', () => {
  console.log(`Sonata at http://127.0.0.1:${port}`);
});
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
```

### `style.css`

```css
/* ==========================================================================
   Sonata — Minimalistic Editorial Music Theory Design System
   Warm alabaster stationery, deep obsidian dark mode, iPhone 15 ready.
   ========================================================================== */

:root,
html[data-theme="light"] {
  --bg: #F7F6F2;
  --nav-bg: #F1EFEA;
  --surface: #FFFFFF;
  --surface-2: #F1EFEA;
  --surface-3: #E6E3DB;

  --text: #191918;
  --text-2: #656560;
  --text-3: #93928C;

  --border: rgba(25, 25, 24, 0.08);
  --border-strong: rgba(25, 25, 24, 0.16);

  --accent: #2F54EB;
  --accent-hover: #2443C9;
  --accent-soft: rgba(47, 84, 235, 0.09);
  --accent-text: #FFFFFF;

  --sage: #2B8A3E;
  --sage-soft: rgba(43, 138, 62, 0.10);
  --warm: #C94A1E;
  --warm-soft: rgba(201, 74, 30, 0.10);

  /* Theory Lab color coding (calm, refined palette) */
  --lab-int: #0086D1;
  --lab-int-bg: rgba(0, 134, 209, 0.10);
  --lab-chord: #D6286C;
  --lab-chord-bg: rgba(214, 40, 108, 0.10);
  --lab-sev: #7C3AED;
  --lab-sev-bg: rgba(124, 58, 237, 0.10);
  --lab-prog: #2B8A3E;
  --lab-prog-bg: rgba(43, 138, 62, 0.10);

  --shadow: 0 1px 2px rgba(25, 25, 24, 0.04), 0 4px 16px rgba(25, 25, 24, 0.03);
  --shadow-lg: 0 10px 30px rgba(25, 25, 24, 0.10), 0 2px 8px rgba(25, 25, 24, 0.04);
}

html[data-theme="dark"] {
  --bg: #111214;
  --nav-bg: #16171A;
  --surface: #1A1B1F;
  --surface-2: #22242A;
  --surface-3: #2C2F37;

  --text: #ECECE9;
  --text-2: #9A9CA3;
  --text-3: #6C7078;

  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);

  --accent: #6C8CFF;
  --accent-hover: #85A0FF;
  --accent-soft: rgba(108, 140, 255, 0.14);
  --accent-text: #111214;

  --sage: #51CF66;
  --sage-soft: rgba(81, 207, 102, 0.14);
  --warm: #FF922B;
  --warm-soft: rgba(255, 146, 43, 0.14);

  --lab-int: #38BDF8;
  --lab-int-bg: rgba(56, 189, 248, 0.14);
  --lab-chord: #F472B6;
  --lab-chord-bg: rgba(244, 114, 182, 0.14);
  --lab-sev: #A78BFA;
  --lab-sev-bg: rgba(167, 139, 250, 0.14);
  --lab-prog: #51CF66;
  --lab-prog-bg: rgba(81, 207, 102, 0.14);

  --shadow: 0 2px 12px rgba(0, 0, 0, 0.30);
  --shadow-lg: 0 14px 36px rgba(0, 0, 0, 0.55);
}

*, *::before, *::after { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.01em;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  overflow-x: hidden;
}

button, a, select, input, textarea {
  font-family: inherit;
  touch-action: manipulation;
}

/* Shell */
.shell {
  display: flex;
  min-height: 100dvh;
}

/* Desktop Sidebar */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 228px;
  background: var(--nav-bg);
  border-right: 1px solid var(--border);
  padding: 22px 14px 18px;
  display: flex;
  flex-direction: column;
  z-index: 100;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  padding: 0 6px;
  margin-bottom: 18px;
  color: var(--text);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.035em;
  cursor: pointer;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #141518;
  border: 1px solid rgba(255, 255, 255, 0.12);
  flex-shrink: 0;
}
html[data-theme="dark"] .brand-mark { background: #23252C; }
.brand-mark svg { width: 17px; height: 17px; }
.brand-dot { color: var(--accent); }

.btn-sidebar-add {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 100%;
  min-height: 38px;
  margin-bottom: 18px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  box-shadow: var(--shadow);
  cursor: pointer;
}
.btn-sidebar-add svg { color: var(--accent); }
.btn-sidebar-add:hover { border-color: var(--border-strong); }

.nav-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 36px;
  padding: 7px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--text-2);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease;
}
.nav-item svg { width: 17px; height: 17px; flex-shrink: 0; }
.nav-item:hover { color: var(--text); background: rgba(25, 25, 24, 0.04); }
html[data-theme="dark"] .nav-item:hover { background: rgba(255, 255, 255, 0.05); }
.nav-item.active {
  background: var(--surface);
  border-color: var(--border);
  color: var(--text);
  font-weight: 600;
  box-shadow: var(--shadow);
}
.nav-item.active svg { color: var(--accent); }

.nav-badge {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 650;
  background: var(--warm-soft);
  color: var(--warm);
  font-variant-numeric: tabular-nums;
}

.nav-footer {
  display: flex;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.nav-footer-btn {
  flex: 1;
  min-height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 12px;
  font-weight: 550;
  cursor: pointer;
}
.nav-footer-btn:hover { color: var(--text); border-color: var(--border-strong); }
.nav-footer-btn.is-muted { flex: 0 0 auto; padding: 0 10px; }

.mobile-header { display: none; }

/* Main Content */
.content {
  flex: 1;
  margin-left: 228px;
  padding: 40px 36px 80px;
  display: flex;
  justify-content: center;
}

.view { display: none; width: 100%; max-width: 900px; animation: fadeIn 0.16s ease; }
.view.active { display: block; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }

.view-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}
.view-head h2 { font-size: 26px; font-weight: 700; letter-spacing: -0.035em; margin: 0 0 2px; }
.view-head p { font-size: 13.5px; color: var(--text-2); margin: 0; }

/* Buttons & Controls */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 38px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid transparent;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.12s ease, background 0.14s ease, border-color 0.14s ease;
  white-space: nowrap;
}
.btn:active { transform: scale(0.97); }
.btn-sm { min-height: 32px; padding: 5px 12px; font-size: 12.5px; border-radius: 8px; }
.btn-primary { background: var(--accent); color: var(--accent-text); }
.btn-primary:hover { background: var(--accent-hover); }
.btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border); }
.btn-secondary:hover { border-color: var(--border-strong); background: var(--surface-2); }
.btn-cta-full { width: 100%; min-height: 46px; border-radius: 999px; font-size: 14.5px; }
.btn-cta-hero { width: 100%; max-width: 280px; min-height: 46px; border-radius: 999px; font-size: 14.5px; box-shadow: 0 3px 12px rgba(47, 84, 235, 0.22); }
.btn-text { background: none; border: none; color: var(--text-2); font-size: 13px; font-weight: 550; cursor: pointer; padding: 6px 8px; border-radius: 7px; }
.btn-text:hover { color: var(--text); background: var(--surface-2); }
.btn-quiet { display: block; margin: 10px auto 0; background: none; border: none; color: var(--text-3); font-size: 12.5px; cursor: pointer; padding: 4px 10px; border-radius: 6px; }
.btn-quiet:hover { color: var(--text); background: var(--surface-2); }

.icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 17px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.icon-btn:hover { color: var(--text); border-color: var(--border-strong); }

.pill-tag {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  background: var(--surface-2);
  color: var(--text-2);
  white-space: nowrap;
}
.pill-tag.is-sage { background: var(--sage-soft); color: var(--sage); }
.pill-tag.is-warm { background: var(--warm-soft); color: var(--warm); }

input[type="text"], input[type="search"], textarea, select {
  width: 100%;
  min-height: 38px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-family: inherit;
  font-size: 13.5px;
}
input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.segmented-bar {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  margin-bottom: 16px;
}
.seg-btn {
  border: none;
  background: transparent;
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 550;
  padding: 6px 14px;
  border-radius: 7px;
  cursor: pointer;
}
.seg-btn.active { background: var(--surface); color: var(--text); font-weight: 650; box-shadow: var(--shadow); }

/* Today Hero Card Stack */
.today-wrap { max-width: 500px; margin: 28px auto 0; }
.today-intro { text-align: center; margin-bottom: 24px; }
.today-intro h2 { font-size: 28px; font-weight: 700; letter-spacing: -0.035em; margin: 0 0 4px; }
.today-intro p { font-size: 14px; color: var(--text-2); margin: 0; }

.hero-stack { position: relative; }
.stack-edge {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--surface);
  pointer-events: none;
}
.stack-edge.edge-2 { top: -7px; transform: scale(0.955) rotate(-1.2deg); opacity: 0.55; background: var(--surface-2); }
.stack-edge.edge-1 { top: -3px; transform: scale(0.98) rotate(0.7deg); opacity: 0.85; }

.hero-card {
  position: relative;
  z-index: 2;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 28px 28px 30px;
  text-align: center;
  box-shadow: var(--shadow);
}

.deck-select-pill {
  width: auto;
  min-height: 32px;
  padding: 4px 14px;
  border-radius: 999px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 12.5px;
  font-weight: 600;
  margin-bottom: 22px;
  cursor: pointer;
}

.hero-metric { display: flex; align-items: baseline; justify-content: center; gap: 10px; margin-bottom: 4px; }
.hero-num { font-size: 62px; font-weight: 700; line-height: 1; letter-spacing: -0.05em; font-variant-numeric: tabular-nums; }
.hero-num.is-done { color: var(--sage); }
.hero-label { font-size: 17px; font-weight: 500; color: var(--text-2); }
.hero-sub { font-size: 13px; color: var(--text-3); margin: 0 0 24px; }

.calm-footer { display: flex; justify-content: center; gap: 10px; margin-top: 20px; font-size: 12.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.calm-footer strong { color: var(--text); font-weight: 650; }

/* Study Session */
.study-wrap, .lab-session { max-width: 620px; margin: 0 auto; }
.study-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.study-progress-wrap { flex: 1; max-width: 240px; text-align: center; font-size: 12px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.mini-progress { height: 4px; border-radius: 999px; background: var(--surface-3); overflow: hidden; margin-top: 4px; }
.mini-progress div { height: 100%; background: var(--accent); transition: width 0.25s ease; }

.study-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 22px 26px 28px;
  min-height: 310px;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  cursor: pointer;
  margin-bottom: 20px;
}
.study-card-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.study-card-body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 14px; }
.study-front-text { font-size: clamp(22px, 4vw, 30px); font-weight: 700; letter-spacing: -0.025em; }
.study-back-text { font-size: clamp(20px, 3.6vw, 28px); font-weight: 700; color: var(--accent); letter-spacing: -0.02em; }
.study-desc { font-size: 14px; color: var(--text-2); max-width: 440px; margin: 0; line-height: 1.55; }
.study-visual-staff { color: var(--text); }
.study-piano-mini { width: 100%; max-width: 460px; margin-top: 6px; }

.grade-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.grade-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 58px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: var(--shadow);
}
.grade-btn small { font-size: 11px; font-weight: 500; opacity: 0.72; margin-top: 1px; }
.grade-btn.is-again { background: var(--warm-soft); color: var(--warm); border-color: transparent; }
.grade-btn.is-good { background: var(--accent); color: var(--accent-text); border-color: transparent; }

/* Interactive Piano */
.piano-scroll {
  width: 100%;
  border-radius: 10px;
}
.piano-shell {
  position: relative;
  width: 100%;
  height: 126px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  background: var(--surface-3);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}
.piano-hint-mobile { display: none; }
.piano-whites { display: flex; width: 100%; height: 100%; }
.piano-blacks { position: absolute; inset: 0 0 auto 0; height: 61%; pointer-events: none; }

.piano-key {
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 6px;
  transition: background 0.08s ease, transform 0.06s ease;
}
.piano-key.is-white {
  flex: 1;
  height: 100%;
  background: #FFFFFF;
  color: #666662;
  border-right: 1px solid rgba(0, 0, 0, 0.12);
}
.piano-key.is-white:last-child { border-right: none; }
.piano-key.is-black {
  position: absolute;
  top: 0;
  height: 100%;
  background: #1C1D21;
  color: #FFFFFF;
  border-radius: 0 0 5px 5px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.35);
  pointer-events: auto;
  z-index: 2;
}
.piano-key-label { font-size: 9.5px; font-weight: 700; pointer-events: none; }
.piano-key.is-white.is-highlight { background: #DCE7FF; color: #1E3A8A; }
.piano-key.is-black.is-highlight { background: #3B5BDB; color: #FFFFFF; }
.piano-key.is-white.is-root { background: #FFD8E6; color: #9D174D; }
.piano-key.is-black.is-root { background: #D6286C; color: #FFFFFF; }
.piano-key.is-white.is-selected { background: #2F54EB; color: #FFFFFF; }
.piano-key.is-black.is-selected { background: #6C8CFF; color: #111214; }
.piano-key.is-pressed { transform: translateY(1px); filter: brightness(0.92); }

/* Theory Lab */
.lab-group { margin-bottom: 22px; }
.lab-group-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
.lab-group-head h3 { font-size: 14.5px; font-weight: 700; margin: 0; }
.lab-group-head span:last-child { font-size: 12px; color: var(--text-3); }
.type-dot { width: 9px; height: 9px; border-radius: 3px; }
.type-dot.type-interval { background: var(--lab-int); }
.type-dot.type-chord { background: var(--lab-chord); }
.type-dot.type-seventh { background: var(--lab-sev); }
.type-dot.type-progression { background: var(--lab-prog); }

.lab-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 10px; }
.lab-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 92px;
  padding: 14px 8px 10px;
  border-radius: 13px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  transition: transform 0.14s ease, box-shadow 0.14s ease;
}
.lab-tile:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.lab-tile.type-interval:not(.is-locked) { background: var(--lab-int-bg); color: var(--lab-int); border-color: rgba(0, 134, 209, 0.22); }
.lab-tile.type-chord:not(.is-locked) { background: var(--lab-chord-bg); color: var(--lab-chord); border-color: rgba(214, 40, 108, 0.22); }
.lab-tile.type-seventh:not(.is-locked) { background: var(--lab-sev-bg); color: var(--lab-sev); border-color: rgba(124, 58, 237, 0.22); }
.lab-tile.type-progression:not(.is-locked) { background: var(--lab-prog-bg); color: var(--lab-prog); border-color: rgba(43, 138, 62, 0.22); }
.lab-tile.is-locked { background: var(--surface-2); color: var(--text-3); opacity: 0.65; border-style: dashed; }
.lab-tile-sym { font-size: 20px; font-weight: 750; letter-spacing: -0.02em; margin-bottom: 3px; }
.lab-tile-name { font-size: 11px; color: var(--text-2); font-weight: 550; text-align: center; }
.lab-tile-badge { position: absolute; top: 6px; right: 6px; font-size: 9px; font-weight: 700; text-transform: uppercase; padding: 1px 5px; border-radius: 999px; background: var(--surface); color: var(--text-2); }

.lab-banner { border-radius: 18px 18px 0 0; padding: 28px 20px; text-align: center; color: #FFFFFF; }
.lab-banner.is-compact { padding: 20px 18px; }
.lab-banner.type-interval { background: #0086D1; }
.lab-banner.type-chord { background: #D6286C; }
.lab-banner.type-seventh { background: #7C3AED; }
.lab-banner.type-progression { background: #2B8A3E; }
.lab-banner-type { display: inline-block; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 2px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.22); margin-bottom: 10px; }
.lab-banner-sym { font-size: 46px; font-weight: 750; letter-spacing: -0.03em; line-height: 1.1; }
.lab-banner-name { font-size: 16px; font-weight: 600; margin-top: 4px; opacity: 0.95; }
.lab-banner-formula { font-size: 13px; margin-top: 4px; opacity: 0.85; }

.lab-card-body { background: var(--surface); border: 1px solid var(--border); border-top: none; border-radius: 0 0 18px 18px; padding: 22px; box-shadow: var(--shadow); }
.lab-deps { margin-bottom: 14px; }
.lab-deps-label { display: block; font-size: 11px; font-weight: 650; text-transform: uppercase; color: var(--text-3); margin-bottom: 6px; }
.lab-chip { display: inline-flex; gap: 5px; padding: 4px 10px; border-radius: 8px; font-size: 12.5px; background: var(--surface-2); }
.lab-chip.type-interval { background: var(--lab-int-bg); color: var(--lab-int); }
.lab-chip.type-chord { background: var(--lab-chord-bg); color: var(--lab-chord); }
.lab-chip.type-seventh { background: var(--lab-sev-bg); color: var(--lab-sev); }
.lab-plus { margin: 0 6px; color: var(--text-3); font-weight: 700; }
.lab-story { font-size: 14.5px; line-height: 1.6; margin: 0 0 16px; }
.lab-audio-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
.lab-notes-label { font-size: 13px; font-weight: 600; color: var(--text-2); }
.lab-visuals { display: flex; flex-direction: column; gap: 12px; margin-bottom: 18px; }
.lab-staff { text-align: center; color: var(--text); background: var(--surface-2); border-radius: 12px; padding: 8px; }
.lab-selected-row { display: flex; justify-content: space-between; align-items: center; margin: 12px 0; font-size: 13px; color: var(--text-2); }
.lab-quiz-actions { display: flex; gap: 10px; justify-content: space-between; margin-top: 14px; }
.lab-quiz-actions .btn { flex: 1; }

.feedback-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-radius: 10px; font-size: 13px; font-weight: 600; margin-top: 12px; flex-wrap: wrap; }
.feedback-bar.is-correct { background: var(--sage-soft); color: var(--sage); }
.feedback-bar.is-wrong { background: var(--warm-soft); color: var(--warm); }

/* Ear Training */
.ear-stats-strip { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
.stat-pill { padding: 5px 12px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border); font-size: 12.5px; color: var(--text-2); font-variant-numeric: tabular-nums; }
.stat-pill strong { color: var(--text); font-weight: 700; margin-right: 4px; }

.ear-modes-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; margin-bottom: 12px; }
.ear-modes-scroll::-webkit-scrollbar { display: none; }
.segmented-bar.is-ear-modes { margin-bottom: 0; white-space: nowrap; }
.ear-controls-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
.pill-toggle {
  min-height: 34px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.pill-toggle.is-on { background: var(--accent-soft); color: var(--accent); border-color: rgba(47, 84, 235, 0.25); }
.ear-helper-note { font-size: 12px; color: var(--text-3); }

.ear-card { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 28px 24px; box-shadow: var(--shadow); text-align: center; }
.ear-play-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 999px;
  border: none;
  background: var(--accent);
  color: var(--accent-text);
  font-size: 16px;
  font-weight: 650;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(47, 84, 235, 0.25);
}
.ear-play-btn:active { transform: scale(0.96); }
.ear-play-icon { font-size: 18px; }
.ear-prompt { font-size: 13px; color: var(--text-3); margin: 12px 0 22px; }
.ear-options-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.ear-options-grid.is-dense { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ear-opt-btn {
  min-height: 48px;
  padding: 10px 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.ear-opt-btn:hover:not(:disabled) { border-color: var(--border-strong); background: var(--surface-3); }
.ear-opt-btn.is-correct { background: var(--sage-soft); color: var(--sage); border-color: var(--sage); }
.ear-opt-btn.is-wrong { background: var(--warm-soft); color: var(--warm); border-color: var(--warm); }

.tap-pad-wrap { margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); text-align: left; }
.tap-pad-meta { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; color: var(--text-2); margin-bottom: 10px; font-variant-numeric: tabular-nums; }
.tap-pad-meta strong { color: var(--text); }
.tap-pad-btn {
  width: 100%;
  min-height: 64px;
  border-radius: 14px;
  border: 1px dashed var(--border-strong);
  background: var(--surface-2);
  color: var(--text);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: transform 0.06s ease, background 0.08s ease;
}
.tap-pad-btn.is-hit { transform: scale(0.97); background: var(--accent-soft); color: var(--accent); border-color: var(--accent); border-style: solid; }

/* Roadmap & XP Tracks */
.xp-card { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: var(--shadow); margin-bottom: 16px; }
.xp-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
.xp-badge-wrap { display: flex; align-items: center; gap: 12px; }
.xp-lv { min-width: 62px; height: 42px; padding: 0 12px; border-radius: 12px; background: var(--accent); color: var(--accent-text); display: inline-flex; align-items: center; justify-content: center; font-weight: 750; font-variant-numeric: tabular-nums; }
.xp-rank { font-size: 17px; font-weight: 700; }
.xp-sub { font-size: 12.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.xp-nums { font-size: 13.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.xp-nums strong { font-size: 18px; color: var(--text); }

.xp-track { width: 100%; height: 6px; border-radius: 999px; background: var(--surface-3); overflow: hidden; }
.xp-track.is-hero { height: 10px; margin-bottom: 16px; background: var(--surface-2); }
.xp-track.is-mini { height: 4px; margin-top: 8px; }
.xp-fill { height: 100%; border-radius: 999px; background: var(--accent); transition: width 0.35s ease; }

.xp-tracks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.track-card { padding: 12px; border-radius: 12px; background: var(--surface-2); border: 1px solid var(--border); }
.track-head { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; margin-bottom: 7px; white-space: nowrap; }
.track-head span { display: inline-flex; align-items: center; gap: 6px; font-weight: 650; }
.track-head i { width: 8px; height: 8px; border-radius: 3px; display: inline-block; }
.track-card.is-ear i, .track-card.is-ear .xp-fill { background: var(--lab-int); }
.track-card.is-theory i, .track-card.is-theory .xp-fill { background: var(--lab-chord); }
.track-card.is-harmony i, .track-card.is-harmony .xp-fill { background: var(--sage); }
.track-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--text-3); margin-top: 6px; font-variant-numeric: tabular-nums; }

.rm-levels { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }
.rm-lv-card { padding: 12px 13px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); color: var(--text); text-align: left; cursor: pointer; }
.rm-lv-card > div:first-child { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; }
.rm-lv-card strong { font-size: 13.5px; }
.rm-lv-card span { font-size: 11.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.rm-lv-card.active { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
.rm-lv-card.lv-l1 .xp-fill { background: var(--sage); }
.rm-lv-card.lv-l2 .xp-fill { background: var(--accent); }
.rm-lv-card.lv-l3 .xp-fill { background: var(--lab-sev); }
.rm-lv-card.lv-all .xp-fill { background: var(--text); }

.rm-toolbar { display: flex; gap: 10px; align-items: center; margin-bottom: 16px; flex-wrap: wrap; }
.rm-toolbar input { flex: 1; min-width: 200px; }
.segmented-bar.is-compact { margin-bottom: 0; }

.rm-chapter { display: grid; grid-template-columns: 20px 1fr; gap: 12px; }
.rm-rail { display: flex; flex-direction: column; align-items: center; padding-top: 6px; }
.rm-node { width: 11px; height: 11px; border-radius: 50%; border: 2px solid var(--border-strong); background: var(--bg); }
.rm-node.is-partial { border-color: var(--accent); background: var(--accent-soft); }
.rm-node.is-complete { border-color: var(--sage); background: var(--sage); }
.rm-line { width: 2px; flex: 1; background: var(--border); margin: 5px 0; }
.rm-chapter:last-child .rm-line { display: none; }
.rm-chapter-body { padding-bottom: 20px; min-width: 0; }
.rm-chapter-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.rm-chapter-head > div { display: flex; align-items: center; gap: 8px; }
.rm-chapter-head h3 { font-size: 14.5px; font-weight: 700; margin: 0; }
.rm-count { font-size: 12px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.lv-pill { font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
.lv-pill.lv-l1 { background: var(--sage-soft); color: var(--sage); }
.lv-pill.lv-l2 { background: var(--accent-soft); color: var(--accent); }
.lv-pill.lv-l3 { background: var(--lab-sev-bg); color: var(--lab-sev); }

.rm-list { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; box-shadow: var(--shadow); }
.rm-row + .rm-row { border-top: 1px solid var(--border); }
.rm-row-main { display: flex; align-items: center; gap: 10px; padding: 10px 14px; }
.rm-check { width: 22px; height: 22px; border-radius: 7px; border: 1.5px solid var(--border-strong); background: var(--surface); color: #FFF; font-size: 13px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; padding: 0; }
.rm-check.checked { background: var(--sage); border-color: var(--sage); }
.rm-toggle { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px; border: none; background: none; color: inherit; cursor: pointer; text-align: left; padding: 2px 0; min-width: 0; }
.rm-title { font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rm-row.is-done .rm-title { color: var(--text-2); }
.rm-meta { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; }
.rm-xp { font-size: 11px; font-weight: 600; color: var(--text-3); font-variant-numeric: tabular-nums; }
.rm-xp.is-earned { color: var(--sage); }
.rm-detail { padding: 12px 14px 14px 46px; background: var(--surface-2); border-top: 1px solid var(--border); }
.rm-form { display: inline-block; padding: 3px 9px; border-radius: 6px; background: var(--surface); border: 1px solid var(--border); font-size: 12px; font-weight: 600; color: var(--text-2); }
.rm-detail p { font-size: 13px; line-height: 1.55; margin: 8px 0 10px; }
.rm-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.rm-learn-btn { min-height: 28px; padding: 4px 10px; font-size: 12px; flex-shrink: 0; }
.rm-next-btn { max-width: 100%; overflow: hidden; }
.rm-next-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Interactive Lesson Player */
.lp-wrap { max-width: 680px; margin: 0 auto; }
.lp-top { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.lp-progress-wrap { flex: 1; min-width: 0; }
.lp-progress-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--text-2); font-weight: 550; gap: 8px; }
.lp-progress-meta span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.lp-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 28px 28px 22px;
  box-shadow: var(--shadow-lg);
}
.lp-title { font-size: 24px; font-weight: 700; letter-spacing: -0.03em; margin: 0 0 12px; }
.lp-body { font-size: 15px; line-height: 1.65; color: var(--text-2); margin: 0 0 18px; }
.lp-body strong { color: var(--text); }
.lp-audio-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.lp-piano-wrap { margin: 14px 0; }
.lp-tip {
  margin: 14px 0 4px;
  padding: 12px 14px;
  border-radius: 11px;
  background: var(--accent-soft);
  color: var(--text);
  font-size: 13.5px;
  line-height: 1.5;
}
.lp-quiz-prompt { font-size: 15px; font-weight: 600; margin: 6px 0 14px; }
.lp-quiz-options { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }
.lp-opt {
  min-height: 48px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 13.5px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.lp-opt:hover:not(:disabled) { border-color: var(--border-strong); background: var(--surface-3); }
.lp-opt.is-correct { background: var(--sage-soft); color: var(--sage); border-color: var(--sage); }
.lp-opt.is-wrong { background: var(--warm-soft); color: var(--warm); border-color: var(--warm); }

.lp-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}
.lp-dots { display: flex; gap: 6px; }
.lp-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--surface-3); }
.lp-dot.done { background: var(--sage); }
.lp-dot.active { background: var(--accent); width: 20px; border-radius: 999px; }

/* Today Next Lesson CTA */
.today-next-lesson {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow);
  cursor: pointer;
  text-align: left;
  transition: transform 0.14s ease, border-color 0.14s ease;
}
.today-next-lesson:hover { transform: translateY(-1px); border-color: var(--border-strong); }
.today-next-kicker { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent); }
.today-next-title { display: block; font-size: 14px; font-weight: 650; margin-top: 1px; }
.today-next-arrow { font-size: 16px; color: var(--text-3); }

@media (max-width: 819px) {
  .lp-card { padding: 20px 18px 18px; }
  .lp-title { font-size: 20px; }
  .lp-quiz-options { grid-template-columns: 1fr; }
  .lp-dots { display: none; }
}

/* Library */
.deck-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 12px; margin-bottom: 16px; }
.deck-card, .piano-sandbox-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px; box-shadow: var(--shadow); }
.piano-sandbox-card { margin-bottom: 16px; }
.piano-sandbox-card .piano-shell { margin-top: 12px; }
.deck-card-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.deck-card-meta { font-size: 12px; color: var(--text-3); margin: 4px 0 0; }
.lib-search-row { margin-bottom: 12px; }
.cards-list { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; box-shadow: var(--shadow); }
.card-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 14px; }
.card-row + .card-row { border-top: 1px solid var(--border); }
.card-row-main { min-width: 0; }
.card-row-main strong { display: block; font-size: 13.5px; }
.card-row-main span { display: block; font-size: 12px; color: var(--text-2); }
.card-row-actions { display: flex; gap: 6px; flex-shrink: 0; }

/* Modal & Toast */
.modal-overlay { position: fixed; inset: 0; background: rgba(17, 18, 20, 0.42); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; padding: 18px; z-index: 1000; }
.modal-card { width: 100%; max-width: 440px; max-height: calc(100dvh - 36px); overflow-y: auto; -webkit-overflow-scrolling: touch; background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: var(--shadow-lg); }
.modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.modal-head h3 { margin: 0; font-size: 18px; }
.field { display: block; margin-bottom: 12px; }
.field span { display: block; font-size: 12px; font-weight: 600; color: var(--text-2); margin-bottom: 5px; }

.toast-container { position: fixed; top: 18px; right: 18px; z-index: 2000; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
.toast { padding: 9px 14px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); color: var(--text); font-size: 12.5px; font-weight: 600; box-shadow: var(--shadow-lg); }
.toast-success { color: var(--sage); }
.toast.fade-out { opacity: 0; transition: opacity 0.2s ease; }

.empty-msg { text-align: center; padding: 28px; color: var(--text-3); }
.hidden { display: none !important; }

/* ==========================================================================
   iPhone 15 & Mobile Optimization (393x852, Dynamic Island, Home Indicator)
   ========================================================================== */
@media (max-width: 819px) {
  input[type="text"], input[type="search"], textarea, select {
    font-size: 16px !important;
  }

  .mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 95;
    width: 100%;
    padding: max(10px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) 10px max(16px, env(safe-area-inset-left));
    background: rgba(247, 246, 242, 0.86);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-bottom: 1px solid var(--border);
  }
  html[data-theme="dark"] .mobile-header { background: rgba(17, 18, 20, 0.86); }
  .mobile-header .brand { margin: 0; padding: 0; font-size: 17px; min-height: 36px; }
  .mobile-actions { display: flex; gap: 8px; }
  .mobile-icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-size: 18px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .shell { flex-direction: column; }
  .nav {
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: auto;
    padding: 6px max(8px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));
    background: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(22px) saturate(180%);
    -webkit-backdrop-filter: blur(22px) saturate(180%);
    border-right: none;
    border-top: 1px solid var(--border);
    flex-direction: row;
  }
  html[data-theme="dark"] .nav { background: rgba(22, 23, 26, 0.88); }
  .nav .brand, .btn-sidebar-add, .nav-footer { display: none; }
  .nav-links {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    width: 100%;
    gap: 2px;
  }
  .nav-item {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 4px 2px;
    gap: 2px;
    font-size: 10.5px;
    background: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
  }
  .nav-item.active { color: var(--accent); }
  .nav-badge { position: absolute; top: 1px; right: 8px; font-size: 9.5px; padding: 0 4px; }

  .content { margin-left: 0; padding: 16px max(16px, env(safe-area-inset-right)) calc(96px + env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left)); }
  .today-wrap { margin-top: 8px; }
  .hero-num { font-size: 52px; }
  .btn-text { min-height: 36px; display: inline-flex; align-items: center; padding: 6px 10px; }
  .btn-quiet { min-height: 36px; display: inline-flex; align-items: center; padding: 6px 12px; }
  .seg-btn { min-height: 34px; padding: 6px 14px; }
  .xp-tracks { gap: 7px; }
  .track-card { padding: 10px 8px; }
  .track-head { flex-direction: column; align-items: flex-start; gap: 2px; font-size: 11px; margin-bottom: 6px; }
  .track-head strong { font-size: 10px; color: var(--text-3); }
  .track-meta { flex-direction: column; gap: 1px; font-size: 10px; }
  .rm-levels { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .rm-toolbar { flex-direction: column; align-items: stretch; gap: 8px; }
  .rm-toolbar input { min-width: 0; }
  .rm-toolbar .segmented-bar { display: grid; grid-template-columns: repeat(3, 1fr); width: 100%; }
  .rm-toolbar .seg-btn { justify-content: center; text-align: center; }
  .rm-chapter { grid-template-columns: 1fr; }
  .rm-rail { display: none; }
  .rm-row-main { padding: 8px 12px; gap: 10px; min-height: 50px; }
  .rm-check { position: relative; }
  .rm-check::after { content: ''; position: absolute; inset: -10px; }
  .rm-toggle { min-height: 36px; padding: 4px 0; }
  .rm-xp { display: none; }
  .rm-learn-btn { min-height: 34px; padding: 5px 11px; }
  .rm-detail { padding: 12px 14px 14px; }
  .rm-next-btn { width: 100%; justify-content: space-between; min-height: 40px; }
  .deck-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .deck-card { padding: 12px; }
  .deck-card-head { flex-wrap: wrap; gap: 4px; }
  .deck-card-head .pill-tag { font-size: 10.5px; padding: 2px 7px; }
  .ear-options-grid,
  .ear-options-grid.is-dense { grid-template-columns: 1fr 1fr; gap: 8px; }
  .lab-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .piano-hint-desktop { display: none; }
  .piano-hint-mobile { display: inline; }
  .piano-scroll.is-scrollable {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-x;
    scrollbar-width: none;
  }
  .piano-scroll.is-scrollable::-webkit-scrollbar { display: none; }
  .piano-shell { height: 124px; }
  .piano-shell[data-octaves="2"] { min-width: 530px; }
  .piano-scroll.is-scrollable .piano-shell { touch-action: pan-x manipulation; }
  .modal-overlay { align-items: flex-start; padding: max(20px, env(safe-area-inset-top)) 14px max(18px, env(safe-area-inset-bottom)); }
  .modal-card { padding: 18px; max-height: calc(100dvh - max(38px, env(safe-area-inset-top) + env(safe-area-inset-bottom))); }
  .modal-card textarea { resize: none; }
  .toast-container { top: auto; bottom: calc(74px + env(safe-area-inset-bottom)); left: 14px; right: 14px; }
}
```

### `test/smoke.test.js`

```javascript
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  midiToFreq, buildChord, buildInterval, buildScale,
  samePitchClassSet, transposeMidis, SCALE_DEGREES, KEY_SIGNATURES
} from '../js/theory.js';
import { scheduleCard, createDefaultStats } from '../js/fsrs.js';
import { computeLevel } from '../js/xp.js';
import { LAB_CURRICULUM, LAB_BY_ID, ROADMAP_CHAPTERS, ALL_ROADMAP_ITEMS } from '../js/data.js';
import { LESSON_CONTENT, getLessonForTopic } from '../js/lessons.js';
import { renderStaffSVG } from '../js/staff.js';

test('theory math: A4=440Hz, chords, intervals, scales, modes & transposition', () => {
  assert.equal(Math.round(midiToFreq(69)), 440);
  assert.deepEqual(buildChord(60, 'maj'), [60, 64, 67]);
  assert.deepEqual(buildChord(60, 'min7'), [60, 63, 67, 70]);
  assert.deepEqual(buildChord(60, 'm7b5'), [60, 63, 66, 70]);
  assert.deepEqual(buildChord(60, 'dim7'), [60, 63, 66, 69]);
  assert.deepEqual(buildChord(60, 'aug'), [60, 64, 68]);
  assert.deepEqual(buildInterval(60, 'P5'), [60, 67]);
  assert.deepEqual(buildScale(60, 'major'), [60, 62, 64, 65, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'melodic'), [60, 62, 63, 65, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'phrygian'), [60, 61, 63, 65, 67, 68, 70, 72]);
  assert.deepEqual(buildScale(60, 'lydian'), [60, 62, 64, 66, 67, 69, 71, 72]);
  assert.deepEqual(buildScale(60, 'whole-tone'), [60, 62, 64, 66, 68, 70, 72]);
  assert.deepEqual(transposeMidis([60, 64, 67], 2), [62, 66, 69]);
  assert.equal(samePitchClassSet([60, 64, 67], [72, 64, 67]), true);
  assert.equal(samePitchClassSet([60, 63, 67], [60, 64, 67]), false);
  assert.equal(SCALE_DEGREES.length, 10);
  assert.equal(KEY_SIGNATURES.length, 12);
});

test('staff renderer supports treble, bass, and grand clefs', () => {
  const treble = renderStaffSVG([60, 64, 67], { clef: 'treble' });
  const bass = renderStaffSVG([43, 47, 50], { clef: 'bass' });
  const grand = renderStaffSVG([48, 55, 60, 64, 67], { clef: 'grand' });
  assert.ok(treble.includes('𝄞'));
  assert.ok(bass.includes('𝄢'));
  assert.ok(grand.includes('𝄞') && grand.includes('𝄢'));
});

test('FSRS scheduling advances intervals on Good/Easy and resets on Again', () => {
  const card = { stats: createDefaultStats() };
  const g1 = scheduleCard(card, 3, 1000);
  assert.ok(g1.interval >= 2);
  const g2 = scheduleCard({ stats: g1 }, 3, 1000);
  assert.ok(g2.interval > g1.interval);
  const lapsed = scheduleCard({ stats: g2 }, 1, 1000);
  assert.equal(lapsed.interval, 0);
  assert.equal(lapsed.lapses, 1);
});

test('XP curve, Theory Lab graph integrity & 100% handcrafted lesson coverage', () => {
  assert.equal(computeLevel(0, 50).level, 1);
  assert.equal(computeLevel(50, 50).level, 2);
  assert.equal(computeLevel(200, 50).level, 3);

  // Theory Lab dependencies must all resolve cleanly
  assert.ok(LAB_CURRICULUM.length >= 23, `Expected >= 23 lab items, got ${LAB_CURRICULUM.length}`);
  for (const item of LAB_CURRICULUM) {
    for (const dep of item.deps || []) {
      assert.ok(LAB_BY_ID.has(dep), `Missing Lab dependency ${dep} on ${item.id}`);
    }
  }

  // Roadmap & 100% handcrafted lessons with active-recall quiz on EVERY topic
  assert.ok(ROADMAP_CHAPTERS.length >= 11, `Expected >= 11 chapters, got ${ROADMAP_CHAPTERS.length}`);
  assert.equal(new Set(ALL_ROADMAP_ITEMS.map(i => i.id)).size, ALL_ROADMAP_ITEMS.length);
  assert.equal(ALL_ROADMAP_ITEMS.length, 48);

  for (const item of ALL_ROADMAP_ITEMS) {
    assert.ok(LESSON_CONTENT[item.id], `Missing handcrafted lesson for ${item.id}`);
    const lesson = getLessonForTopic(item);
    assert.ok(Array.isArray(lesson.slides) && lesson.slides.length >= 2, `Need >= 2 slides for ${item.id}`);
    const hasCheck = lesson.slides.some(s => Boolean(s.quiz || s.pianoQuiz));
    assert.ok(hasCheck, `Missing active-recall quiz/pianoQuiz for ${item.id}`);
  }
});
```
