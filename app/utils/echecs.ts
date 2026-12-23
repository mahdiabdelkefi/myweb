// Logique pure des puzzles d'échecs (sans DOM, donc testable).

// Une ligne par rangée, de la 8e à la 1re. Majuscules = Blancs, minuscules = Noirs,
// « . » = case vide. Exemple : « ....N... » = cavalier blanc en e4 (rangée 4).
export interface ChessPuzzle {
  id: string
  title: string
  objective: string
  rows: string[]
  solution: { from: string; to: string }
  explanation: string
}

export const PUZZLES: ChessPuzzle[] = [
  {
    id: 'fourchette-dame',
    title: 'Fourchette du cavalier',
    objective: 'Blancs à jouer : gagne la dame noire.',
    rows: [
      'r.....k.',
      'p..q.p.p',
      '........',
      '........',
      '....N...',
      '.....Q..',
      '........',
      '.......K',
    ],
    solution: { from: 'e4', to: 'f6' },
    explanation:
      'Nf6+ attaque à la fois le roi en g8 et la dame en d7. Le roi doit fuir, et Nxd7 gagne la dame.',
  },
  {
    id: 'fourchette-tour',
    title: 'Le cavalier attrape la tour',
    objective: 'Blancs à jouer : gagne la tour noire.',
    rows: [
      'r...k...',
      '........',
      '........',
      '...N....',
      '........',
      '........',
      '........',
      '.......K',
    ],
    solution: { from: 'd5', to: 'c7' },
    explanation:
      'Nc7+ attaque le roi en e8 et la tour en a8. Le roi ne peut pas prendre le cavalier, et Nxa8 gagne la tour.',
  },
  {
    id: 'poussee-pion',
    title: 'Le pion qui fourche',
    objective: 'Blancs à jouer : gagne une pièce.',
    rows: [
      '......k.',
      '........',
      '...n.r..',
      '........',
      '....P...',
      '........',
      '........',
      '.......K',
    ],
    solution: { from: 'e4', to: 'e5' },
    explanation:
      'e5 attaque à la fois le cavalier en d6 et la tour en f6. Les Noirs ne peuvent sauver qu’une des deux pièces.',
  },
  {
    id: 'double-tour',
    title: 'Le cavalier voit deux tours',
    objective: 'Blancs à jouer : gagne une tour.',
    rows: [
      '......k.',
      '..r.....',
      '.....r..',
      '........',
      '........',
      '....N...',
      '........',
      '.......K',
    ],
    solution: { from: 'e3', to: 'd5' },
    explanation:
      'Nd5 attaque en même temps les tours en c7 et f6. Les Noirs ne peuvent en sauver qu’une, et Nxc7 ou Nxf6 gagne l’autre.',
  },
  {
    id: 'dame-diagonale',
    title: 'La dame fourche le roi et la tour',
    objective: 'Blancs à jouer : gagne la tour noire.',
    rows: [
      'r.....k.',
      '........',
      '........',
      '........',
      '........',
      '........',
      '........',
      '...Q...K',
    ],
    solution: { from: 'd1', to: 'd5' },
    explanation:
      'Dd5+ donne échec au roi en g8 par la diagonale et attaque la tour en a8. Après la fuite du roi, Dxa8 gagne la tour.',
  },
]

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

// Coordonnées (ligne 0 = 8e rangée) d'une case algébrique comme « e4 ».
export function squareToCoords(square: string): { row: number; col: number } {
  const col = FILES.indexOf(square[0] ?? '')
  const rank = Number(square[1])
  if (col < 0 || !Number.isInteger(rank) || rank < 1 || rank > 8) {
    throw new RangeError(`Case invalide : ${square}`)
  }
  return { row: 8 - rank, col }
}

export function coordsToSquare(row: number, col: number): string {
  return `${FILES[col]}${8 - row}`
}

// Pièce présente sur une case, ou null si elle est vide.
export function pieceAt(rows: string[], square: string): string | null {
  const { row, col } = squareToCoords(square)
  const char = rows[row]?.[col]
  if (char === undefined) throw new RangeError(`Case hors du plateau : ${square}`)
  return char === '.' ? null : char
}

export function isWhitePiece(piece: string): boolean {
  return piece !== piece.toLowerCase()
}

// Choisit un puzzle au hasard, en évitant de reproposer le précédent si possible.
export function pickPuzzle(
  puzzles: ChessPuzzle[],
  previousId?: string,
  rng: () => number = Math.random,
): ChessPuzzle {
  if (puzzles.length === 0) throw new RangeError('Aucun puzzle disponible')
  const pool = puzzles.length > 1 ? puzzles.filter((p) => p.id !== previousId) : puzzles
  const index = Math.min(pool.length - 1, Math.floor(rng() * pool.length))
  return pool[index] as ChessPuzzle
}

export function isSolution(puzzle: ChessPuzzle, from: string, to: string): boolean {
  return puzzle.solution.from === from && puzzle.solution.to === to
}
