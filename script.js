// ── State ──────────────────────────────────────────────────────────────
let clickCount = 0;

const messages = [
  "Nice click!",
  "Again!",
  "You can't stop, can you?",
  "That felt good.",
  "Keep going...",
  "Magnificent.",
  "A true clicking champion.",
  "Your mouse is proud of you.",
  "Have you considered clicking professionally?",
  "Scientists can't explain this.",
  "Clicking intensifies.",
  "Is this all you do?",
  "You are the chosen one.",
  "Every click brings balance to the universe.",
  "OK but seriously, are you OK?",
];

// ── DOM refs ───────────────────────────────────────────────────────────
const btn         = document.getElementById('clickBtn');
const messageEl   = document.getElementById('message');
const counterEl   = document.getElementById('counter');
const counterWrap = document.getElementById('counter-wrap');
const burstBox    = document.getElementById('burst-container');

// ── Particle colors ────────────────────────────────────────────────────
const COLORS = [
  '#a78bfa', '#818cf8', '#38bdf8', '#f472b6',
  '#facc15', '#34d399', '#fb923c', '#f87171',
];

// ── Main handler ───────────────────────────────────────────────────────
function handleClick() {
  clickCount++;

  // 1. Update counter
  counterEl.textContent = clickCount;
  triggerBump(counterWrap);

  // 2. Show a message
  const msg = messages[(clickCount - 1) % messages.length];
  showMessage(msg);

  // 3. Animate the button
  triggerCelebrate(btn);

  // 4. Burst particles from the button centre
  burstParticles(btn, 20);

  // 5. Milestone effects
  if (clickCount % 10 === 0) {
    bigBurst(btn, 50);
    showMessage(`${clickCount} clicks! You absolute legend.`);
  }
}

// ── Helpers ────────────────────────────────────────────────────────────

function showMessage(text) {
  messageEl.classList.remove('visible');
  // Force reflow so the transition re-triggers
  void messageEl.offsetWidth;
  messageEl.textContent = text;
  messageEl.classList.add('visible');
}

function triggerCelebrate(el) {
  el.classList.remove('celebrate', 'pressed');
  void el.offsetWidth;
  el.classList.add('celebrate');
  el.addEventListener('animationend', () => el.classList.remove('celebrate'), { once: true });
}

function triggerBump(el) {
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

function burstParticles(originEl, count) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width  / 2;
  const cy = rect.top  + rect.height / 2;
  spawnParticles(cx, cy, count, 160);
}

function bigBurst(originEl, count) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width  / 2;
  const cy = rect.top  + rect.height / 2;
  spawnParticles(cx, cy, count, 280);
}

function spawnParticles(cx, cy, count, maxRadius) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const angle  = Math.random() * 2 * Math.PI;
    const radius = (0.4 + Math.random() * 0.6) * maxRadius;
    const tx     = Math.cos(angle) * radius;
    const ty     = Math.sin(angle) * radius;
    const dur    = (0.5 + Math.random() * 0.6).toFixed(2) + 's';
    const color  = COLORS[Math.floor(Math.random() * COLORS.length)];
    const size   = (6 + Math.random() * 10).toFixed(1) + 'px';

    p.style.cssText = `
      left: ${cx}px;
      top:  ${cy}px;
      width:  ${size};
      height: ${size};
      background: ${color};
      --tx: ${tx.toFixed(1)}px;
      --ty: ${ty.toFixed(1)}px;
      --dur: ${dur};
      box-shadow: 0 0 6px ${color};
    `;

    burstBox.appendChild(p);
    p.addEventListener('animationend', () => p.remove(), { once: true });
  }
}
