// Three bunnies to play against: 0 is half asleep, 1 is wide awake, 2 is clever. Even the clever one must answer in a blink.
import { RULES, think } from '/shared/table-rules.js';
const any = (a) => a[Math.floor(Math.random() * a.length)], OLD = ['noughts', 'four', 'boxes', 'draughts'], DICE = ['hop', 'snakes'];
const DEEP = {
  noughts: 9, four: 9, boxes: 8, draughts: 10, morris: 8, mancala: 12, flapjacks: 8, hop: 1,
  gomoku: 3, hex: 3, order: 3, tama: 4, sim: 6, breakthrough: 4, konane: 5, seega: 4,
  alquerque: 4, halma: 2, snakes: 1, chomp: 8, nim: 4, oware: 6, kayles: 6, isola: 4,
};

// Look `deep` moves ahead, but give up when the time is gone and keep the best answer so far.
function look(id, state, deep, ms) {
  const g = RULES[id], me = state.turn, end = performance.now() + ms; let moves = g.moves(state), best = moves, n = 0;
  const go = (s, d, a, b) => {
    if (!(++n & 15) && performance.now() > end) throw look;
    const r = g.result(s); if (r.over) return r.winner === null ? 0 : r.winner === me ? 10000 + d : -10000 - d;
    if (d <= 0) return g.rate(s, me);
    const mine = s.turn === me;
    for (const m of g.moves(s)) { const v = go(g.play(s, m), d - 1, a, b); if (mine) a = Math.max(a, v); else b = Math.min(b, v); if (a >= b) break; }
    return mine ? a : b;
  };
  try {
    for (let d = 1; d <= deep; d++) {
      // the window stays one point open, so moves that are just as good are really just as good
      let top = -Infinity; const seen = []; for (const m of moves) { const v = go(g.play(state, m), d - 1, top - 1, Infinity); seen.push([v, m]); top = Math.max(top, v); }
      best = seen.filter((q) => q[0] === top).map((q) => q[1]); moves = seen.sort((p, q) => q[0] - p[0]).map((q) => q[1]);
      if (Math.abs(top) >= 10000 || moves.length === 1) break;
    }
  } catch (e) { if (e !== look) throw e; }
  return any(best);
}

export function choose(id, state, level = 1) {
  const g = RULES[id], moves = g.moves(state); if (moves.length === 1) return moves[0];
  if (level === 2) return look(id, state, DEEP[id] ?? g.depth ?? 2, 170);
  if (OLD.includes(id)) return level ? think(id, state, id === 'noughts' ? .3 : .18) : Math.random() < .5 ? any(moves) : look(id, state, 1, 60);
  return Math.random() < (DICE.includes(id) ? [.85, .45] : [.65, .12])[level] ? any(moves) : look(id, state, level ? g.depth : 1, 120);
}
