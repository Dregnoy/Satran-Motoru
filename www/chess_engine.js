/**
 * Hafif, sıfır bağımlılıklı İstemci Taraflı Satranç Kural ve Bulmaca Motoru (iOS Çevrimdışı)
 */
const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function sqName(r, f) { return FILES[f] + (8 - r); }
function parseSq(s) {
  const f = FILES.indexOf(s[0]);
  const r = 8 - parseInt(s[1], 10);
  return [r, f];
}
function isUpper(ch) { return ch && ch === ch.toUpperCase(); }
function pieceColor(ch) { return ch ? (isUpper(ch) ? 'w' : 'b') : null; }

class MiniChess {
  constructor(fen) {
    this.loadFen(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  }

  loadFen(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    this.grid = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 8; r++) {
      let f = 0;
      for (const ch of rows[r]) {
        if (/\d/.test(ch)) f += parseInt(ch, 10);
        else { this.grid[r][f] = ch; f++; }
      }
    }
    this.turn = parts[1] || 'w';
    this.castling = parts[2] || '-';
    this.ep = parts[3] && parts[3] !== '-' ? parts[3] : null;
  }

  clone() {
    const c = new MiniChess();
    c.grid = this.grid.map(r => r.slice());
    c.turn = this.turn;
    c.castling = this.castling;
    c.ep = this.ep;
    return c;
  }

  toFen() {
    const rows = this.grid.map(row => {
      let s = '', empty = 0;
      for (const p of row) {
        if (!p) empty++;
        else { if (empty) { s += empty; empty = 0; } s += p; }
      }
      if (empty) s += empty;
      return s;
    });
    return `${rows.join('/')} ${this.turn} ${this.castling || '-'} ${this.ep || '-'} 0 1`;
  }

  findKing(color) {
    const k = color === 'w' ? 'K' : 'k';
    for (let r = 0; r < 8; r++)
      for (let f = 0; f < 8; f++)
        if (this.grid[r][f] === k) return [r, f];
    return null;
  }

  isSquareAttacked(tr, tf, byColor) {
    // Pawns
    const pDir = byColor === 'w' ? 1 : -1;
    const pChar = byColor === 'w' ? 'P' : 'p';
    for (const df of [-1, 1]) {
      const rr = tr + pDir, ff = tf + df;
      if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && this.grid[rr][ff] === pChar) return true;
    }
    // Knights
    const nChar = byColor === 'w' ? 'N' : 'n';
    for (const [dr, df] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const rr = tr + dr, ff = tf + df;
      if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && this.grid[rr][ff] === nChar) return true;
    }
    // Kings
    const kChar = byColor === 'w' ? 'K' : 'k';
    for (let dr = -1; dr <= 1; dr++) {
      for (let df = -1; df <= 1; df++) {
        if (!dr && !df) continue;
        const rr = tr + dr, ff = tf + df;
        if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && this.grid[rr][ff] === kChar) return true;
      }
    }
    // Orthogonal (Rook/Queen)
    const rChars = byColor === 'w' ? ['R', 'Q'] : ['r', 'q'];
    for (const [dr, df] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      let rr = tr + dr, ff = tf + df;
      while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
        const p = this.grid[rr][ff];
        if (p) { if (rChars.includes(p)) return true; break; }
        rr += dr; ff += df;
      }
    }
    // Diagonal (Bishop/Queen)
    const bChars = byColor === 'w' ? ['B', 'Q'] : ['b', 'q'];
    for (const [dr, df] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
      let rr = tr + dr, ff = tf + df;
      while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
        const p = this.grid[rr][ff];
        if (p) { if (bChars.includes(p)) return true; break; }
        rr += dr; ff += df;
      }
    }
    return false;
  }

  inCheck(color = this.turn) {
    const k = this.findKing(color);
    if (!k) return false;
    return this.isSquareAttacked(k[0], k[1], color === 'w' ? 'b' : 'w');
  }

  pseudoMovesFrom(r, f) {
    const p = this.grid[r][f];
    if (!p || pieceColor(p) !== this.turn) return [];
    const col = this.turn;
    const opp = col === 'w' ? 'b' : 'w';
    const type = p.toLowerCase();
    const moves = [];

    const add = (tr, tf, promo = '') => {
      moves.push({ from: sqName(r, f), to: sqName(tr, tf), uci: sqName(r, f) + sqName(tr, tf) + promo });
    };

    if (type === 'p') {
      const dir = col === 'w' ? -1 : 1;
      const startRow = col === 'w' ? 6 : 1;
      const promoRow = col === 'w' ? 0 : 7;
      if (r + dir >= 0 && r + dir < 8 && !this.grid[r + dir][f]) {
        if (r + dir === promoRow) add(r + dir, f, 'q');
        else {
          add(r + dir, f);
          if (r === startRow && !this.grid[r + 2 * dir][f]) add(r + 2 * dir, f);
        }
      }
      for (const df of [-1, 1]) {
        const rr = r + dir, ff = f + df;
        if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
          const target = this.grid[rr][ff];
          if ((target && pieceColor(target) === opp) || (this.ep && sqName(rr, ff) === this.ep)) {
            if (rr === promoRow) add(rr, ff, 'q');
            else add(rr, ff);
          }
        }
      }
    } else if (type === 'n') {
      for (const [dr, df] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const rr = r + dr, ff = f + df;
        if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && pieceColor(this.grid[rr][ff]) !== col) add(rr, ff);
      }
    } else if (type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let df = -1; df <= 1; df++) {
          if (!dr && !df) continue;
          const rr = r + dr, ff = f + df;
          if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 && pieceColor(this.grid[rr][ff]) !== col) add(rr, ff);
        }
      }
      // Castling
      if (!this.inCheck(col)) {
        const row = col === 'w' ? 7 : 0;
        const kRight = col === 'w' ? 'K' : 'k';
        const qRight = col === 'w' ? 'Q' : 'q';
        if (r === row && f === 4) {
          if (this.castling.includes(kRight) && !this.grid[row][5] && !this.grid[row][6] &&
              !this.isSquareAttacked(row, 5, opp) && !this.isSquareAttacked(row, 6, opp)) {
            add(row, 6);
          }
          if (this.castling.includes(qRight) && !this.grid[row][3] && !this.grid[row][2] && !this.grid[row][1] &&
              !this.isSquareAttacked(row, 3, opp) && !this.isSquareAttacked(row, 2, opp)) {
            add(row, 2);
          }
        }
      }
    } else {
      const dirs = type === 'r' ? [[-1,0],[1,0],[0,-1],[0,1]]
        : type === 'b' ? [[-1,-1],[-1,1],[1,-1],[1,1]]
        : [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
      for (const [dr, df] of dirs) {
        let rr = r + dr, ff = f + df;
        while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
          const t = this.grid[rr][ff];
          if (!t) add(rr, ff);
          else {
            if (pieceColor(t) === opp) add(rr, ff);
            break;
          }
          rr += dr; ff += df;
        }
      }
    }
    return moves;
  }

  applyMove(uci) {
    const [fr, ff] = parseSq(uci.slice(0, 2));
    const [tr, tf] = parseSq(uci.slice(2, 4));
    const promo = uci[4] || '';
    const p = this.grid[fr][ff];
    if (!p) return;
    const col = pieceColor(p);
    const type = p.toLowerCase();

    // En passant capture
    if (type === 'p' && this.ep && sqName(tr, tf) === this.ep && !this.grid[tr][tf]) {
      this.grid[fr][tf] = null;
    }
    // Castling rook move
    if (type === 'k' && Math.abs(tf - ff) === 2) {
      if (tf === 6) { this.grid[fr][5] = this.grid[fr][7]; this.grid[fr][7] = null; }
      if (tf === 2) { this.grid[fr][3] = this.grid[fr][0]; this.grid[fr][0] = null; }
    }

    this.grid[tr][tf] = promo ? (col === 'w' ? promo.toUpperCase() : promo.toLowerCase()) : p;
    this.grid[fr][ff] = null;

    // Update ep
    this.ep = (type === 'p' && Math.abs(tr - fr) === 2) ? sqName((fr + tr) / 2, ff) : null;
    this.turn = col === 'w' ? 'b' : 'w';
  }

  legalMoves(onlyFromSq = null) {
    const all = [];
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        if (onlyFromSq && sqName(r, f) !== onlyFromSq) continue;
        const p = this.grid[r][f];
        if (!p || pieceColor(p) !== this.turn) continue;
        for (const m of this.pseudoMovesFrom(r, f)) {
          const copy = this.clone();
          const mover = this.turn;
          copy.applyMove(m.uci);
          if (!copy.inCheck(mover)) all.push(m);
        }
      }
    }
    return all;
  }

  isCheckmate() {
    return this.inCheck(this.turn) && this.legalMoves().length === 0;
  }

  findMateIn1() {
    for (const m of this.legalMoves()) {
      const c = this.clone();
      c.applyMove(m.uci);
      if (c.isCheckmate()) return m;
    }
    return null;
  }
}
