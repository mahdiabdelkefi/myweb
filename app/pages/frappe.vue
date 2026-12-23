<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  forceFromPressure,
  forceFromSpeed,
  isHardHit,
  HARD_HIT_THRESHOLD,
} from '~/utils/frappe'

type Mood = 'idle' | 'hit' | 'laugh'

const mood = ref<Mood>('idle')
const lastForce = ref<number | null>(null)
const lastWasHard = ref(false)
const hardHits = ref(0)
const attempts = ref(0)

let moodTimer: ReturnType<typeof setTimeout> | null = null

// Suivi de la souris : hors réactivité pour rester léger.
let lastX = 0
let lastY = 0
let lastMoveAt = 0
let currentSpeed = 0
const STILL_AFTER_MS = 120

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const now = performance.now()
  if (lastMoveAt > 0) {
    const dt = Math.max(now - lastMoveAt, 1)
    currentSpeed = Math.hypot(e.clientX - lastX, e.clientY - lastY) / dt
  }
  lastX = e.clientX
  lastY = e.clientY
  lastMoveAt = now
}

// Vitesse du geste juste avant le clic ; nulle si la souris était immobile.
function recentSpeed(): number {
  return performance.now() - lastMoveAt > STILL_AFTER_MS ? 0 : currentSpeed
}

function onHit(e: PointerEvent) {
  attempts.value++
  const force = e.pointerType !== 'mouse' && e.pressure > 0
    ? forceFromPressure(e.pressure)
    : forceFromSpeed(recentSpeed())
  const hard = isHardHit(force)

  lastForce.value = force
  lastWasHard.value = hard
  if (hard) hardHits.value++

  mood.value = hard ? 'hit' : 'laugh'
  if (moodTimer) clearTimeout(moodTimer)
  moodTimer = setTimeout(() => {
    mood.value = 'idle'
  }, 1800)
}

function reset() {
  if (moodTimer) clearTimeout(moodTimer)
  mood.value = 'idle'
  lastForce.value = null
  lastWasHard.value = false
  hardHits.value = 0
  attempts.value = 0
}

onMounted(() => window.addEventListener('pointermove', onPointerMove))
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  if (moodTimer) clearTimeout(moodTimer)
})

const forcePercent = computed(() =>
  lastForce.value === null ? null : Math.round(lastForce.value * 100),
)
const thresholdPercent = Math.round(HARD_HIT_THRESHOLD * 100)

const message = computed(() => {
  if (lastForce.value === null) return 'Tape le bonhomme. Tu oses ?'
  if (lastWasHard.value) return `BAM ! Il est K.O. 💥 Force : ${forcePercent.value} %`
  return `Hahaha, tu tapes comme une caresse 😂 Force : ${forcePercent.value} %`
})
</script>

<template>
  <section>
    <NuxtLink to="/" class="back">← Retour</NuxtLink>
    <h1>Frappe rim</h1>
    <p class="intro">
      Tape le bonhomme. Si tu frappes assez fort, il tombe K.O. ; sinon, il rit de toi.
    </p>

    <div class="arena">
      <div
        class="target"
        role="button"
        tabindex="0"
        aria-label="Frapper le bonhomme"
        @pointerdown="onHit"
      >
        <StickMan :mood="mood" />
      </div>

      <p class="message" aria-live="polite">{{ message }}</p>

      <div class="meter" aria-hidden="true">
        <div
          class="fill"
          :class="{ hard: lastWasHard }"
          :style="{ width: `${forcePercent ?? 0}%` }"
        />
        <span class="threshold" :style="{ left: `${thresholdPercent}%` }" />
      </div>
      <p class="hint">
        Sur téléphone, la pression de ton doigt compte. Sur ordinateur, abats ta souris vite.
      </p>
    </div>

    <div class="stats">
      <p>Coups forts : <strong>{{ hardHits }}</strong> sur {{ attempts }} essai(s)</p>
      <button v-if="attempts" type="button" class="ghost" @click="reset">Réinitialiser</button>
    </div>
  </section>
</template>

<style scoped>
.back { color: var(--muted); text-decoration: none; }
h1 { font-size: 2rem; margin: 0.5rem 0 0.25rem; }
.intro { color: var(--muted); margin: 0 0 1.5rem; }
.arena {
  background: var(--card); border-radius: 24px; padding: 2rem 1.5rem 1.5rem;
  box-shadow: 0 2px 10px rgb(0 0 0 / 0.06); text-align: center;
}
.target {
  cursor: pointer; user-select: none; touch-action: manipulation;
  border-radius: 16px; padding: 0.5rem;
}
.target:focus-visible { outline: 3px solid var(--accent); }
.message { font-size: 1.25rem; font-weight: 700; min-height: 1.8em; margin: 1rem 0; }
.meter {
  position: relative; height: 14px; border-radius: 999px; background: #ece7df; overflow: visible;
}
.fill {
  height: 100%; border-radius: 999px; background: #2fa84f; transition: width 0.15s ease-out;
}
.fill.hard { background: var(--accent); }
.threshold {
  position: absolute; top: -6px; bottom: -6px; width: 2px; background: var(--ink);
}
.hint { color: var(--muted); font-size: 0.9rem; margin: 1rem 0 0; }
.stats {
  margin-top: 1.5rem; display: flex; align-items: center; justify-content: space-between;
  gap: 1rem; flex-wrap: wrap;
}
.ghost { background: transparent; color: var(--ink); border: 2px solid var(--ink); }
</style>
