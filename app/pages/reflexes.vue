<script setup lang="ts">
import { onBeforeUnmount, ref, computed } from 'vue'
import { classifyReaction, averageReaction, type ReactionLevel } from '~/utils/reaction'

type Phase = 'idle' | 'waiting' | 'ready' | 'done' | 'early'

const phase = ref<Phase>('idle')
const times = ref<number[]>([])
const lastTime = ref<number | null>(null)

let timer: ReturnType<typeof setTimeout> | null = null
let startedAt = 0

const LABELS: Record<ReactionLevel, string> = {
  eclair: 'Éclair ⚡',
  bon: 'Très bon',
  moyen: 'Correct',
  lent: 'Un peu lent',
}

const average = computed(() => (times.value.length ? averageReaction(times.value) : null))
const lastLevel = computed(() => (lastTime.value !== null ? classifyReaction(lastTime.value) : null))

function start() {
  phase.value = 'waiting'
  const delay = 1000 + Math.random() * 3000
  timer = setTimeout(() => {
    phase.value = 'ready'
    startedAt = performance.now()
  }, delay)
}

function onClick() {
  if (phase.value === 'idle' || phase.value === 'done' || phase.value === 'early') {
    start()
  } else if (phase.value === 'waiting') {
    // Clic trop tôt : on annule le test en cours.
    clearTimer()
    phase.value = 'early'
  } else if (phase.value === 'ready') {
    const elapsed = Math.round(performance.now() - startedAt)
    lastTime.value = elapsed
    times.value.push(elapsed)
    phase.value = 'done'
  }
}

function clearTimer() {
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}

function reset() {
  clearTimer()
  times.value = []
  lastTime.value = null
  phase.value = 'idle'
}

onBeforeUnmount(clearTimer)

const message = computed(() => {
  switch (phase.value) {
    case 'idle': return 'Clique pour commencer'
    case 'waiting': return 'Attends le vert…'
    case 'ready': return 'CLIQUE !'
    case 'early': return 'Trop tôt ! Clique pour réessayer'
    case 'done': return `${lastTime.value} ms — ${LABELS[lastLevel.value!]}`
  }
})
</script>

<template>
  <section>
    <NuxtLink to="/" class="back">← Retour</NuxtLink>
    <h1>Test de réflexes</h1>

    <button
      class="arena"
      :class="phase"
      type="button"
      @click="onClick"
    >
      <span>{{ message }}</span>
    </button>

    <div class="stats" v-if="times.length">
      <p>Moyenne : <strong>{{ average }} ms</strong> sur {{ times.length }} essai(s)</p>
      <button type="button" class="ghost" @click="reset">Réinitialiser</button>
    </div>
  </section>
</template>

<style scoped>
.back { color: var(--muted); text-decoration: none; }
h1 { font-size: 2rem; margin: 0.5rem 0 1.5rem; }
.arena {
  width: 100%; min-height: 280px; border-radius: 24px; font-size: 1.5rem;
  background: var(--card); color: var(--ink); box-shadow: 0 2px 10px rgb(0 0 0 / 0.06);
}
.arena.waiting { background: #c9472a; color: #fff; }
.arena.ready { background: #2fa84f; color: #fff; }
.arena.early { background: #ffd166; }
.arena.done { background: var(--card); }
.stats { margin-top: 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.ghost { background: transparent; color: var(--ink); border: 2px solid var(--ink); }
</style>
