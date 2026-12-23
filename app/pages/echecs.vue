<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  PUZZLES,
  coordsToSquare,
  isSolution,
  isWhitePiece,
  pickPuzzle,
  pieceAt,
  type ChessPuzzle,
} from '~/utils/echecs'

const GLYPHS: Record<string, string> = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
}

// Pas de tirage au hasard pendant le rendu serveur : il se fait après le montage,
// pour éviter une différence entre le serveur et le navigateur.
const puzzle = ref<ChessPuzzle | null>(null)
const selected = ref<string | null>(null)
const status = ref<'idle' | 'success' | 'wrong'>('idle')
const showSolution = ref(false)

function newPuzzle() {
  puzzle.value = pickPuzzle(PUZZLES, puzzle.value?.id)
  selected.value = null
  status.value = 'idle'
  showSolution.value = false
}

onMounted(newPuzzle)

const squares = computed(() => {
  if (!puzzle.value) return []
  const result: { square: string; piece: string | null; dark: boolean }[] = []
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = coordsToSquare(row, col)
      result.push({
        square,
        piece: pieceAt(puzzle.value.rows, square),
        dark: (row + col) % 2 === 1,
      })
    }
  }
  return result
})

function glyph(piece: string): string {
  return GLYPHS[piece] ?? ''
}

function isWhite(piece: string | null): boolean {
  return piece !== null && isWhitePiece(piece)
}

function onSquareClick(square: string, piece: string | null) {
  if (!puzzle.value || status.value === 'success') return

  // Sélectionner une pièce blanche.
  if (selected.value === null) {
    if (isWhite(piece)) {
      selected.value = square
      status.value = 'idle'
    }
    return
  }

  // Changer de pièce sélectionnée.
  if (isWhite(piece)) {
    selected.value = square
    return
  }

  const from = selected.value
  selected.value = null
  if (isSolution(puzzle.value, from, square)) {
    status.value = 'success'
  } else {
    status.value = 'wrong'
  }
}

const message = computed(() => {
  if (status.value === 'success') return 'Bravo, c’est le bon coup ! 🎉'
  if (status.value === 'wrong') return 'Pas tout à fait. Essaie encore, ou regarde la solution.'
  return puzzle.value?.objective ?? ''
})
</script>

<template>
  <section>
    <NuxtLink to="/" class="back">← Retour</NuxtLink>
    <h1>Puzzles d’échecs</h1>
    <p class="intro">
      Un exercice tiré au hasard à chaque visite. Clique sur une pièce blanche, puis sur sa case d’arrivée.
    </p>

    <div v-if="puzzle" class="arena">
      <h2 class="title">{{ puzzle.title }}</h2>

      <div class="board" role="grid" aria-label="Échiquier">
        <button
          v-for="cell in squares"
          :key="cell.square"
          type="button"
          class="square"
          :class="[
            cell.dark ? 'dark' : 'light',
            {
              selected: selected === cell.square,
              target: showSolution && puzzle.solution.to === cell.square,
              source: showSolution && puzzle.solution.from === cell.square,
            },
          ]"
          :aria-label="cell.piece ? `${cell.square}, ${cell.piece}` : cell.square"
          @click="onSquareClick(cell.square, cell.piece)"
        >
          <span
            v-if="cell.piece"
            class="piece"
            :class="isWhite(cell.piece) ? 'white' : 'black'"
          >{{ glyph(cell.piece) }}</span>
        </button>
      </div>

      <p class="message" :class="status" aria-live="polite">{{ message }}</p>

      <div class="actions">
        <button v-if="status !== 'success'" type="button" class="ghost" @click="showSolution = !showSolution">
          {{ showSolution ? 'Masquer la solution' : 'Voir la solution' }}
        </button>
        <button type="button" @click="newPuzzle">Nouvel exercice</button>
      </div>

      <p v-if="showSolution || status === 'success'" class="explanation">
        {{ puzzle.explanation }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.back { color: var(--muted); text-decoration: none; }
h1 { font-size: 2rem; margin: 0.5rem 0 0.25rem; }
.intro { color: var(--muted); margin: 0 0 1.5rem; }
.arena {
  background: var(--card); border-radius: 24px; padding: 1.5rem;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.06); text-align: center;
}
.title { margin: 0 0 1rem; font-size: 1.3rem; }
.board {
  display: grid; grid-template-columns: repeat(8, 1fr); width: 100%; max-width: 440px;
  margin: 0 auto; border-radius: 8px; overflow: hidden; aspect-ratio: 1;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.15);
}
.square {
  padding: 0; margin: 0; border-radius: 0; display: flex; align-items: center;
  justify-content: center; font-size: clamp(1.6rem, 6vw, 2.6rem); line-height: 1;
  background: var(--sq-light); color: inherit; font-weight: 400;
}
.square.dark { background: var(--sq-dark); }
.square.light { background: var(--sq-light); }
.square:hover { filter: brightness(1.05); }
.square.selected { box-shadow: inset 0 0 0 4px var(--accent); }
.square.source { box-shadow: inset 0 0 0 4px #2fa84f; }
.square.target { box-shadow: inset 0 0 0 4px var(--accent); }
.piece.white { color: #fff; text-shadow: 0 0 2px #000, 0 0 2px #000; }
.piece.black { color: #111; }
.message { font-size: 1.1rem; font-weight: 700; min-height: 1.8em; margin: 1rem 0 0.5rem; }
.message.success { color: #2fa84f; }
.message.wrong { color: var(--accent); }
.actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
.ghost { background: transparent; color: var(--ink); border: 2px solid var(--ink); }
.explanation { color: var(--muted); margin: 1rem 0 0; }
</style>

<style>
:root {
  --sq-light: #f0d9b5;
  --sq-dark: #b58863;
}
</style>
