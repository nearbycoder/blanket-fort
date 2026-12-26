import { h, $, ready, stage, button, save, sound, toast, sayButton, clamp, calm } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
import {
  GOLDEN_ANGLE, FIB_SEQ, buildPascal, isPrime, PRIMES_100, SYM_PALETTE,
  PUZZLES, symmetrySolution, isEditableSymCell, checkMagicSquare, checkSymmetry,
} from './patterns.js';

await ready;

const solved = new Set(await save.get('solved', []));

const state = {
  tab: 'bloom', // 'bloom' | 'pascal' | 'sieve' | 'puzzles'
  // Fibonacci Bloom
  angle: 137.5,
  seeds: 220,
  bloomKind: 'sunflower', // 'sunflower' | 'pinecone' | 'nautilus'
  // Pascal's Quilt
  pascalRows: 11,
  pascalMod: 2,
  pascalPick: { r: 4, c: 2 },
  // Prime Bubble Pop
  popped: new Set(),
  sievePrime: null,
  sieveDone: false,
  // 30 Pattern Puzzles
  puzzleIdx: 0,
  magicGrid: [],
  magicSel: -1,
  symGrid: [],
  symBrush: 1,
  seqPicked: null,
};

let animT = 0;

// ---------- UI skeleton
const topBar = h('div', { class: 'ng-top' });
const tabBar = h('div', { class: 'ng-tabs' });
const bodyBox = h('div');

$('#main').append(
  h('div', { class: 'wrap' },
    topBar,
    tabBar,
    bodyBox,
  ),
);

function renderTop() {
  topBar.replaceChildren(
    h('div',
      h('h1', 'Number Patterns'),
      h('p', { style: 'margin:2px 0 0;color:#2c5e4b' }, 'Explore nature’s Fibonacci spirals, Pascal’s fractals, prime bubbles, and 30 visual puzzles!'),
    ),
    h('span', { class: 'ng-badge' }, `🌻 ${solved.size} / ${PUZZLES.length} Puzzles Solved`),
  );
}

function renderTabs() {
  const defs = [
    ['bloom', '🌻 Fibonacci Bloom', 'Golden spiral'],
    ['pascal', '🔺 Pascal’s Quilt', 'Fractal multiples'],
    ['sieve', '🫧 Prime Bubble Pop', '1–100 Sieve'],
    ['puzzles', '🧩 30 Pattern Puzzles', `${solved.size}/30 solved`],
  ];
  tabBar.replaceChildren(...defs.map(([id, title, sub]) =>
    h('button', {
      type: 'button',
      class: 'ng-tab',
      'aria-pressed': String(state.tab === id),
      onclick: () => {
        state.tab = id;
        if (id === 'puzzles') loadPuzzle(state.puzzleIdx, false);
        sfx('page');
        renderView();
      },
    }, h('span', title), h('small', sub)),
  ));
}

// ================= 1. FIBONACCI BLOOM =================
function renderBloom() {
  const wrap = h('div', { class: 'ng-canvas-wrap' });
  const angleOut = h('span', `${state.angle.toFixed(1)}°`);
  const seedOut = h('span', `${state.seeds} seeds`);
  const diff = Math.abs(state.angle - GOLDEN_ANGLE);
  const lockMsg = h('div', { class: 'ng-box', style: diff < 0.35 ? 'background:#fef9c3;border-color:#facc15;color:#713f12' : '' });

  function updateMsg() {
    const d = Math.abs(state.angle - GOLDEN_ANGLE);
    if (state.bloomKind === 'nautilus') {
      lockMsg.textContent = 'A Nautilus shell grows chamber by chamber following Fibonacci squares (1, 1, 2, 3, 5, 8, 13…) in a Golden Spiral!';
    } else if (d < 0.35) {
      lockMsg.textContent = '✨ Magic Golden Angle (137.5°)! Every seed gets maximum sunlight with ZERO wasted gaps — count the 13 & 21 Fibonacci spiral arms!';
      lockMsg.style.background = '#fef9c3';
      lockMsg.style.borderColor = '#facc15';
    } else {
      lockMsg.textContent = `At ${state.angle.toFixed(1)}°, seeds line up into spokes with empty wedges! Slide toward 137.5° to lock into nature’s spiral!`;
      lockMsg.style.background = '#effcf6';
      lockMsg.style.borderColor = '#a7f3d0';
    }
  }
  updateMsg();

  bodyBox.replaceChildren(
    h('div', { class: 'ng-grid' },
      h('div', { class: 'ng-card' },
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px' },
          h('h2', '🌻 Fibonacci Bloom Studio'),
          sayButton(() => `Fibonacci numbers add the last two numbers together: 1, 1, 2, 3, 5, 8, 13, 21. Sunflowers and pinecones use the Golden Angle of 137.5 degrees so every seed gets room to grow!`),
        ),
        wrap,
        h('div', { class: 'ng-fib-strip' },
          h('strong', { style: 'font-size:.82rem;align-self:center' }, 'Fibonacci:'),
          ...FIB_SEQ.map((n) => h('span', { class: 'ng-fib-pill' }, String(n))),
        ),
      ),
      h('div', { class: 'ng-card' },
        h('h2', 'Spin Nature’s Angle'),
        h('div', { class: 'ng-chips' },
          ...[['sunflower', '🌻 Sunflower'], ['pinecone', '🌲 Pinecone'], ['nautilus', '🐚 Nautilus']].map(([k, lbl]) =>
            h('button', {
              type: 'button', class: 'ng-chip', 'aria-pressed': String(state.bloomKind === k),
              onclick: () => { state.bloomKind = k; sfx('tap'); renderBloom(); },
            }, lbl),
          ),
        ),
        h('label', { style: 'font-weight:700;font-size:.9rem;display:flex;justify-content:space-between' },
          h('span', 'Turn Angle Between Seeds'), angleOut,
        ),
        h('input', {
          type: 'range', class: 'ng-slider', min: 120, max: 155, step: 0.1, value: state.angle,
          oninput: (e) => {
            state.angle = Number(e.target.value);
            angleOut.textContent = `${state.angle.toFixed(1)}°`;
            updateMsg();
          },
        }),
        h('label', { style: 'font-weight:700;font-size:.9rem;display:flex;justify-content:space-between' },
          h('span', 'Number of Seeds'), seedOut,
        ),
        h('input', {
          type: 'range', class: 'ng-slider', min: 30, max: 360, step: 10, value: state.seeds,
          oninput: (e) => {
            state.seeds = Number(e.target.value);
            seedOut.textContent = `${state.seeds} seeds`;
          },
        }),
        h('div', { class: 'row', style: 'gap:8px' },
          button('✨ Snap to 137.5° Golden Angle', () => {
            state.angle = GOLDEN_ANGLE;
            sfx('magic');
            renderBloom();
          }, { class: 'btn' }),
          button('135° Spokes', () => {
            state.angle = 135;
            sfx('tap');
            renderBloom();
          }, { class: 'btn soft' }),
        ),
        lockMsg,
      ),
    ),
  );

  stage(wrap, (ctx, w, h, dt) => {
    if (!calm) animT += dt;
    ctx.fillStyle = '#0e241d';
    ctx.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    const maxR = Math.min(w, h) * 0.44;

    if (state.bloomKind === 'nautilus') {
      // Draw Fibonacci Golden Spiral & chambers!
      ctx.save();
      ctx.translate(cx, cy + 10);
      const scale = maxR / 36;
      const turns = 4.2;
      const steps = 160;
      const rot = calm ? 0 : animT * 0.15;
      ctx.rotate(rot);

      // Spiral chambers
      for (let i = 10; i < steps; i++) {
        const t0 = (i / steps) * turns * Math.PI * 2;
        const t1 = ((i + 1) / steps) * turns * Math.PI * 2;
        const r0 = 0.65 * Math.exp(0.185 * t0) * scale;
        const r1 = 0.65 * Math.exp(0.185 * t1) * scale;
        if (r1 > maxR * 1.15) break;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(t0) * r0, Math.sin(t0) * r0);
        ctx.lineTo(Math.cos(t1) * r1, Math.sin(t1) * r1);
        ctx.closePath();
        const hue = 32 + (i * 1.4) % 35;
        ctx.fillStyle = i % 8 === 0 ? `hsl(${hue}, 82%, 70%)` : `hsl(${hue}, 65%, 52%)`;
        ctx.fill();
        if (i % 8 === 0) {
          ctx.strokeStyle = '#fef3c7';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(t0) * r0 * 0.35, Math.sin(t0) * r0 * 0.35);
          ctx.lineTo(Math.cos(t0) * r0, Math.sin(t0) * r0);
          ctx.stroke();
        }
      }
      // Outer golden curve
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * turns * Math.PI * 2;
        const rr = 0.65 * Math.exp(0.185 * th) * scale;
        if (rr > maxR * 1.15) break;
        const x = Math.cos(th) * rr, y = Math.sin(th) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Sunflower petals around rim
    if (state.bloomKind === 'sunflower') {
      const petals = 21;
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + (calm ? 0 : animT * 0.08);
        ctx.save();
        ctx.translate(cx + Math.cos(a) * maxR * 0.92, cy + Math.sin(a) * maxR * 0.92);
        ctx.rotate(a);
        ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#fbbf24';
        ctx.beginPath();
        ctx.ellipse(0, 0, maxR * 0.24, maxR * 0.095, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#3b2314';
      ctx.beginPath(); ctx.arc(cx, cy, maxR * 0.86, 0, Math.PI * 2); ctx.fill();
    }

    // Phyllotaxis seeds / pinecone scales
    const angRad = state.angle * Math.PI / 180;
    const count = state.seeds;
    const cScale = (maxR * 0.8) / Math.sqrt(count);
    for (let i = 0; i < count; i++) {
      const r = cScale * Math.sqrt(i + 0.5);
      const th = i * angRad + (calm ? 0 : animT * 0.08);
      const x = cx + Math.cos(th) * r;
      const y = cy + Math.sin(th) * r;
      const sz = clamp(2.8 + (i / count) * 4.5, 2.8, 7.2);
      if (state.bloomKind === 'sunflower') {
        const k = i / count;
        ctx.fillStyle = `hsl(${46 - k * 24}, 92%, ${68 - k * 26}%)`;
        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Pinecone woody diamond scales
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(th);
        ctx.fillStyle = i % 2 === 0 ? '#b45309' : '#92400e';
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sz * 1.3, 0);
        ctx.lineTo(0, sz * 0.95);
        ctx.lineTo(-sz * 1.1, 0);
        ctx.lineTo(0, -sz * 0.95);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
  });
}

// ================= 2. PASCAL'S QUILT =================
function renderPascal() {
  const tri = buildPascal(state.pascalRows);
  const pk = state.pascalPick;
  const val = tri[pk.r]?.[pk.c] ?? 1;
  const hasParents = pk.r > 0 && pk.c > 0 && pk.c < pk.r;
  const pLeft = hasParents ? tri[pk.r - 1][pk.c - 1] : null;
  const pRight = hasParents ? tri[pk.r - 1][pk.c] : null;

  const gridEl = h('div', { class: 'ng-pascal' }, ...tri.map((row, r) =>
    h('div', { class: 'ng-prow' }, ...row.map((num, c) => {
      const isMult = state.pascalMod > 1 && num % state.pascalMod === 0;
      const isPicked = pk.r === r && pk.c === c;
      const isParent = hasParents && r === pk.r - 1 && (c === pk.c - 1 || c === pk.c);
      const cls = `ng-pcell${isMult ? ' mult' : ''}${isParent ? ' parent' : ''}${isPicked ? ' picked' : ''}`;
      return h('button', {
        type: 'button',
        class: cls,
        onclick: () => {
          state.pascalPick = { r, c };
          sfx('chime');
          renderPascal();
        },
      }, String(num));
    })),
  ));

  bodyBox.replaceChildren(
    h('div', { class: 'ng-card' },
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
        h('h2', '🔺 Pascal’s Triangle Fractal Quilt'),
        sayButton(() => `In Pascal's Triangle, every number is the sum of the two numbers right above it! Colouring multiples of 2, 3, 4, or 5 reveals glowing Sierpinski fractal triangles!`),
      ),
      h('div', { class: 'ng-chips' },
        h('strong', { style: 'align-self:center;font-size:.88rem' }, 'Highlight Multiples:'),
        ...[
          [0, 'None'],
          [2, 'Multiples of 2 (Sierpiński!)'],
          [3, 'Multiples of 3'],
          [4, 'Multiples of 4'],
          [5, 'Multiples of 5'],
        ].map(([mod, lbl]) =>
          h('button', {
            type: 'button', class: 'ng-chip', 'aria-pressed': String(state.pascalMod === mod),
            onclick: () => { state.pascalMod = mod; sfx('sparkle'); renderPascal(); },
          }, lbl),
        ),
      ),
      h('div', { class: 'row', style: 'gap:8px;align-items:center' },
        h('span', { style: 'font-weight:700;font-size:.88rem' }, `Rows: ${state.pascalRows}`),
        button('− Row', () => { state.pascalRows = clamp(state.pascalRows - 1, 6, 13); sfx('tap'); renderPascal(); }, { class: 'btn soft', style: 'min-height:36px;padding:.2em .7em;font-size:.88rem' }),
        button('+ Row', () => { state.pascalRows = clamp(state.pascalRows + 1, 6, 13); sfx('tap'); renderPascal(); }, { class: 'btn soft', style: 'min-height:36px;padding:.2em .7em;font-size:.88rem' }),
      ),
      gridEl,
      h('div', { class: 'ng-box' },
        hasParents
          ? h('strong', `Row ${pk.r + 1}: ${pLeft} + ${pRight} = ${val}! `)
          : h('strong', `Row ${pk.r + 1} edge tile = 1! `),
        `Row ${pk.r + 1} adds up to ${2 ** pk.r} (2^${pk.r})! Tap any tile to see its two parents glow gold!`,
      ),
    ),
  );
}

// ================= 3. PRIME BUBBLE POP (SIEVE OF ERATOSTHENES) =================
function renderSieve() {
  const compositesLeft = Array.from({ length: 100 }, (_, i) => i + 1)
    .filter((n) => n >= 2 && !isPrime(n) && !state.popped.has(n)).length;

  function popMultiplesOf(p) {
    let poppedAny = 0;
    for (let m = p * 2; m <= 100; m += p) {
      if (!state.popped.has(m)) {
        state.popped.add(m);
        poppedAny++;
      }
    }
    state.sievePrime = p;
    if (poppedAny > 0) {
      sfx('pop');
      toast(`Popped ${poppedAny} multiples of ${p}!`, 2000);
    } else {
      sfx('chime');
      toast(`${p} is PRIME — all its multiples are already popped!`, 2000);
    }
    checkSieveComplete();
    renderSieve();
  }

  function checkSieveComplete() {
    const rem = Array.from({ length: 100 }, (_, i) => i + 1)
      .filter((n) => n >= 2 && !isPrime(n) && !state.popped.has(n)).length;
    if (rem === 0 && !state.sieveDone) {
      state.sieveDone = true;
      sound.win();
      toast('All 25 Prime Gems revealed from 1 to 100!', 4500);
    }
  }

  function nextGuidePrime() {
    for (const p of [2, 3, 5, 7]) {
      let hasUnpopped = false;
      for (let m = p * 2; m <= 100; m += p) {
        if (!state.popped.has(m)) { hasUnpopped = true; break; }
      }
      if (hasUnpopped) { popMultiplesOf(p); return; }
    }
    toast('Every composite number is already popped!', 2200);
  }

  const bubbles = Array.from({ length: 100 }, (_, idx) => {
    const n = idx + 1;
    const popped = state.popped.has(n);
    const primeReveal = (state.sieveDone && isPrime(n)) || (state.sievePrime === n);
    const cls = n === 1
      ? 'ng-bub unit'
      : `ng-bub${popped ? ' popped' : ''}${primeReveal ? ' prime' : ''}`;
    return h('button', {
      type: 'button',
      class: cls,
      disabled: n === 1 || popped,
      onclick: () => {
        if (isPrime(n)) {
          popMultiplesOf(n);
        } else {
          state.popped.add(n);
          sfx('pop');
          checkSieveComplete();
          renderSieve();
        }
      },
    }, String(n));
  });

  bodyBox.replaceChildren(
    h('div', { class: 'ng-card' },
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
        h('h2', '🫧 Prime Bubble Pop (Sieve of Eratosthenes)'),
        sayButton(() => 'Tap a prime number like 2, 3, 5, or 7 to pop all of its multiples! When only numbers that cannot be divided evenly remain, you have found all 25 prime gems up to 100!'),
      ),
      h('div', { class: 'ng-box' },
        compositesLeft === 0
          ? `🎉 Sieve Complete! All ${PRIMES_100.length} golden bubbles are Prime Numbers!`
          : `Tap a prime number (start with 2, then 3, 5, 7!) to pop all its multiples. ${compositesLeft} composite bubbles left to pop!`,
      ),
      h('div', { class: 'row', style: 'gap:8px' },
        button('⚡ Pop Next Prime’s Multiples (2→3→5→7)', nextGuidePrime, { class: 'btn', disabled: compositesLeft === 0 }),
        button('Reset 1–100 Board', () => {
          state.popped = new Set();
          state.sievePrime = null;
          state.sieveDone = false;
          sfx('whoosh');
          renderSieve();
        }, { class: 'btn soft' }),
      ),
      h('div', { class: 'ng-sieve' }, ...bubbles),
    ),
  );
}

// ================= 4. 30 SOLVABLE VISUAL PATTERN PUZZLES =================
function loadPuzzle(idx, doRender = true) {
  state.puzzleIdx = clamp(idx, 0, PUZZLES.length - 1);
  const p = PUZZLES[state.puzzleIdx];
  state.seqPicked = null;
  if (p.kind === 'magic') {
    state.magicGrid = p.solution.map((v, i) => (p.blanks.includes(i) ? null : v));
    state.magicSel = p.blanks[0];
  } else if (p.kind === 'symmetry') {
    state.symGrid = [...p.given];
    state.symBrush = 1;
  }
  if (doRender) renderPuzzles();
}

function markPuzzleSolved(p) {
  const fresh = !solved.has(p.id);
  if (fresh) {
    solved.add(p.id);
    save.set('solved', [...solved]);
  }
  if (fresh && solved.size === PUZZLES.length) {
    sound.win();
    toast('All 30 Number Pattern puzzles solved! Pattern Wizard!', 5000);
  } else {
    sfx(fresh ? 'level-up' : 'good');
    toast(`Solved: ${p.title}!`, 2600);
  }
  renderTop();
  renderTabs();
}

function renderPuzzles() {
  const p = PUZZLES[state.puzzleIdx];
  const isSolved = solved.has(p.id);

  const pNums = PUZZLES.map((item, i) =>
    h('button', {
      type: 'button',
      class: `ng-pnum${solved.has(item.id) ? ' solved' : ''}`,
      'aria-pressed': String(state.puzzleIdx === i),
      onclick: () => { sfx('tap'); loadPuzzle(i); },
    }, String(i + 1)),
  );

  let workspace;
  if (p.kind === 'sequence') {
    const stones = h('div', { class: 'ng-stones' }, ...p.seq.map((v) =>
      h('div', { class: `ng-stone${v === null ? ' blank' : ''}` }, v === null ? (state.seqPicked ?? '?') : String(v)),
    ));
    const btns = h('div', { class: 'row', style: 'justify-content:center;gap:10px' }, ...p.choices.map((ch) =>
      button(String(ch), () => {
        state.seqPicked = ch;
        if (ch === p.answer) {
          markPuzzleSolved(p);
        } else {
          sfx('bad');
          toast('Not quite — check the pattern jump!', 2200);
        }
        renderPuzzles();
      }, { class: ch === state.seqPicked && ch === p.answer ? 'btn' : 'btn soft' }),
    ));
    workspace = h('div', { style: 'display:grid;gap:12px' }, stones, btns);
  } else if (p.kind === 'magic') {
    const usedCounts = new Map();
    for (const v of state.magicGrid) if (v != null) usedCounts.set(v, (usedCounts.get(v) ?? 0) + 1);
    const needed = p.blanks.map((bi) => p.solution[bi]).sort((a, b) => a - b);

    const cells = state.magicGrid.map((val, i) => {
      const fixed = !p.blanks.includes(i);
      return h('button', {
        type: 'button',
        class: `ng-mcell${fixed ? ' fixed' : ''}${state.magicSel === i ? ' sel' : ''}`,
        disabled: fixed,
        onclick: () => {
          state.magicSel = i;
          sfx('tap');
          renderPuzzles();
        },
      }, val == null ? '?' : String(val));
    });

    // Live row/col sum status
    const rowSums = [0, 3, 6].map((r) => {
      const vals = [state.magicGrid[r], state.magicGrid[r + 1], state.magicGrid[r + 2]];
      const s = vals.reduce((a, b) => a + (b ?? 0), 0);
      const ok = vals.every((v) => v != null) && s === p.targetSum;
      return h('span', { class: 'ng-fib-pill', style: ok ? 'background:#dcfce7;color:#166534' : '' }, `Row ${r / 3 + 1}: ${s}/${p.targetSum}`);
    });

    const tray = h('div', { class: 'ng-chips', style: 'justify-content:center' }, ...needed.map((num) =>
      h('button', {
        type: 'button',
        class: 'ng-chip',
        style: 'min-width:48px;font-size:1.1rem',
        onclick: () => {
          if (state.magicSel < 0) return;
          state.magicGrid[state.magicSel] = num;
          sfx('piece-place');
          const nextBlank = p.blanks.find((bi) => state.magicGrid[bi] == null);
          if (nextBlank != null) state.magicSel = nextBlank;
          if (checkMagicSquare(state.magicGrid, p.targetSum)) {
            markPuzzleSolved(p);
          }
          renderPuzzles();
        },
      }, String(num)),
    ));

    workspace = h('div', { style: 'display:grid;gap:10px;justify-items:center' },
      h('div', { style: 'font-weight:700;color:#0e7052' }, `Magic Target Sum = ${p.targetSum}`),
      h('div', { class: 'ng-magic' }, ...cells),
      h('div', { class: 'ng-fib-strip' }, ...rowSums),
      h('div', { style: 'font-size:.86rem;color:#2c5e4b' }, 'Tap a yellow blank cell, then pick a number below:'),
      tray,
    );
  } else {
    // Symmetry tiling 4x4
    const n = p.size;
    const gridStyle = `grid-template-columns:repeat(${n},auto)`;
    const cells = state.symGrid.map((colId, idx) => {
      const editable = isEditableSymCell(p, idx);
      const col = SYM_PALETTE[colId]?.hex ?? '#e2e8f0';
      const r = Math.floor(idx / n), c = idx % n;
      let borderStyle = '';
      if ((p.axis === 'vertical' || p.axis === 'both') && c === n / 2) borderStyle += 'border-left:4px solid #f59e0b;';
      if ((p.axis === 'horizontal' || p.axis === 'both') && r === n / 2) borderStyle += 'border-top:4px solid #f59e0b;';
      return h('button', {
        type: 'button',
        class: `ng-scell${editable ? '' : ' locked'}`,
        style: `background:${col};${borderStyle}`,
        disabled: !editable,
        'aria-label': `Row ${r + 1} Column ${c + 1}`,
        onclick: () => {
          state.symGrid[idx] = state.symGrid[idx] === state.symBrush ? 0 : state.symBrush;
          sfx('piece-place');
          if (checkSymmetry(p, state.symGrid)) {
            markPuzzleSolved(p);
          }
          renderPuzzles();
        },
      });
    });

    const palette = h('div', { class: 'ng-chips', style: 'justify-content:center' }, ...SYM_PALETTE.map((sw) =>
      h('button', {
        type: 'button',
        class: 'ng-chip',
        'aria-pressed': String(state.symBrush === sw.id),
        onclick: () => { state.symBrush = sw.id; sfx('tap'); renderPuzzles(); },
      }, h('span', { style: `display:inline-block;width:13px;height:13px;border-radius:4px;background:${sw.hex};border:1px solid #0003;vertical-align:-2px;margin-right:5px` }), sw.name),
    ));

    workspace = h('div', { style: 'display:grid;gap:10px;justify-items:center' },
      h('div', { style: 'font-weight:700;color:#0e7052' }, `Mirror Axis: ${p.axis === 'both' ? '4-Way Kaleidoscope (Vertical + Horizontal)' : p.axis.toUpperCase()}`),
      h('div', { class: 'ng-sym', style: gridStyle }, ...cells),
      palette,
    );
  }

  const kindLabel = p.kind === 'sequence' ? 'Number Sequence' : p.kind === 'magic' ? 'Magic Square' : 'Symmetry Quilt';

  bodyBox.replaceChildren(
    h('div', { class: 'ng-card' },
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap' },
        h('h2', `Puzzle ${state.puzzleIdx + 1}/30: ${p.title} (${kindLabel})`),
        sayButton(() => `Puzzle ${state.puzzleIdx + 1}, ${p.title}. ${p.hint}`),
      ),
      h('div', { class: 'ng-pbar' }, ...pNums),
      h('div', { class: 'ng-box' }, h('strong', isSolved ? '✓ Solved! ' : 'Hint: '), p.hint),
      workspace,
      h('div', { class: 'row', style: 'justify-content:center;gap:8px' },
        button('← Prev', () => loadPuzzle((state.puzzleIdx - 1 + PUZZLES.length) % PUZZLES.length), { class: 'btn soft' }),
        button('Reset Puzzle', () => { sfx('whoosh'); loadPuzzle(state.puzzleIdx); }, { class: 'btn soft' }),
        button('Next →', () => loadPuzzle((state.puzzleIdx + 1) % PUZZLES.length), { class: 'btn' }),
      ),
    ),
  );
}

function renderView() {
  renderTop();
  renderTabs();
  if (state.tab === 'bloom') renderBloom();
  else if (state.tab === 'pascal') renderPascal();
  else if (state.tab === 'sieve') renderSieve();
  else renderPuzzles();
}

loadPuzzle(0, false);
renderView();
