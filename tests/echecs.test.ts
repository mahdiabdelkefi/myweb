import { describe, it, expect } from 'vitest'
import {
  PUZZLES,
  coordsToSquare,
  isSolution,
  isWhitePiece,
  pickPuzzle,
  pieceAt,
  squareToCoords,
} from '../app/utils/echecs'

describe('coordonnées des cases', () => {
  it('convertit a8 et h1 dans les deux sens', () => {
    expect(squareToCoords('a8')).toEqual({ row: 0, col: 0 })
    expect(squareToCoords('h1')).toEqual({ row: 7, col: 7 })
    expect(coordsToSquare(4, 4)).toBe('e4')
  })

  it('refuse une case invalide', () => {
    expect(() => squareToCoords('i1')).toThrow(RangeError)
    expect(() => squareToCoords('e9')).toThrow(RangeError)
  })
})

describe('pieceAt', () => {
  const rows = ['....k...', '........', '........', '........', '....N...', '........', '........', '.....K..']

  it('lit la pièce présente sur une case', () => {
    expect(pieceAt(rows, 'e4')).toBe('N')
    expect(pieceAt(rows, 'e8')).toBe('k')
  })

  it('renvoie null pour une case vide', () => {
    expect(pieceAt(rows, 'a1')).toBeNull()
  })

  it('distingue Blancs et Noirs', () => {
    expect(isWhitePiece('N')).toBe(true)
    expect(isWhitePiece('k')).toBe(false)
  })
})

describe('puzzles', () => {
  it('ont tous un plateau 8 × 8 valide', () => {
    for (const puzzle of PUZZLES) {
      expect(puzzle.rows).toHaveLength(8)
      for (const row of puzzle.rows) expect(row).toHaveLength(8)
    }
  })

  it('ont une solution qui part d’une pièce blanche', () => {
    for (const puzzle of PUZZLES) {
      const piece = pieceAt(puzzle.rows, puzzle.solution.from)
      expect(piece, puzzle.id).not.toBeNull()
      expect(isWhitePiece(piece as string), puzzle.id).toBe(true)
      expect(pieceAt(puzzle.rows, puzzle.solution.to), puzzle.id).toBeNull()
    }
  })

  it('ont des identifiants uniques', () => {
    const ids = PUZZLES.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('isSolution', () => {
  const puzzle = PUZZLES[0]!

  it('accepte le bon coup', () => {
    expect(isSolution(puzzle, 'e4', 'f6')).toBe(true)
  })

  it('refuse un mauvais coup', () => {
    expect(isSolution(puzzle, 'e4', 'g5')).toBe(false)
    expect(isSolution(puzzle, 'f3', 'f6')).toBe(false)
  })
})

describe('pickPuzzle', () => {
  it('choisit selon le générateur aléatoire', () => {
    expect(pickPuzzle(PUZZLES, undefined, () => 0).id).toBe(PUZZLES[0]!.id)
    expect(pickPuzzle(PUZZLES, undefined, () => 0.999).id).toBe(PUZZLES[PUZZLES.length - 1]!.id)
  })

  it('évite de reproposer le puzzle précédent', () => {
    for (let i = 0; i < 20; i++) {
      const picked = pickPuzzle(PUZZLES, PUZZLES[0]!.id)
      expect(picked.id).not.toBe(PUZZLES[0]!.id)
    }
  })

  it('reste sur le seul puzzle disponible', () => {
    expect(pickPuzzle([PUZZLES[0]!], PUZZLES[0]!.id).id).toBe(PUZZLES[0]!.id)
  })

  it('refuse une liste vide', () => {
    expect(() => pickPuzzle([])).toThrow(RangeError)
  })
})
