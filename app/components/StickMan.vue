<script setup lang="ts">
// Bonhomme en bâtonnets. Trois humeurs : repos, frappé (K.O.), et il rigole.
defineProps<{ mood: 'idle' | 'hit' | 'laugh' }>()
</script>

<template>
  <svg class="stickman" :class="mood" viewBox="0 0 220 260" role="img" aria-label="Bonhomme">
    <g v-if="mood === 'hit'" class="hit-fx">
      <polygon points="18,40 32,68 4,62 30,52 12,22" />
      <polygon points="200,36 206,66 230,50 208,74" />
      <text x="128" y="26" class="label">BAM !</text>
    </g>
    <text v-if="mood === 'laugh'" x="10" y="30" class="label laugh-label">HA HA HA !</text>

    <g class="figure">
      <g class="head">
        <circle cx="110" cy="70" r="32" />
        <!-- Yeux -->
        <g v-if="mood === 'hit'">
          <path d="M92 58 L104 70 M104 58 L92 70" />
          <path d="M116 58 L128 70 M128 58 L116 70" />
        </g>
        <g v-else-if="mood === 'laugh'">
          <path d="M92 72 Q99 60 106 72" />
          <path d="M114 72 Q121 60 128 72" />
        </g>
        <g v-else>
          <circle cx="99" cy="66" r="3" class="dot" />
          <circle cx="121" cy="66" r="3" class="dot" />
        </g>
        <!-- Bouche -->
        <path v-if="mood === 'hit'" d="M96 92 Q103 84 110 92 T124 92" />
        <path v-else-if="mood === 'laugh'" d="M94 84 Q110 106 126 84 Z" class="mouth-open" />
        <path v-else d="M98 86 Q110 92 122 86" />
        <!-- Larme de rire -->
        <path v-if="mood === 'laugh'" d="M88 76 q-4 8 0 12 q4 -4 0 -12" class="tear" />
      </g>

      <path d="M110 102 L110 180" />
      <path class="arm arm-l" d="M110 125 L76 160" />
      <path class="arm arm-r" d="M110 125 L144 160" />
      <path d="M110 180 L84 240" />
      <path d="M110 180 L136 240" />
    </g>
  </svg>
</template>

<style scoped>
.stickman {
  width: 220px; height: 260px; display: block; margin: 0 auto; overflow: visible;
}
.stickman * {
  fill: none; stroke: var(--ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round;
}
.stickman .dot { fill: var(--ink); stroke: none; }
.stickman .mouth-open { fill: var(--ink); }
.stickman .tear { fill: #4aa3df; stroke: none; }
.stickman .label { fill: #c9472a; stroke: none; font-size: 24px; font-weight: 900; font-family: inherit; }
.stickman .laugh-label { fill: #2fa84f; font-size: 20px; }
.stickman .hit-fx polygon { fill: #ffd166; stroke-width: 3; }

.figure { transform-origin: 110px 240px; }
.arm { transform-origin: 110px 125px; }

/* Frappé : le bonhomme bascule en arrière. */
.stickman.hit .figure { animation: knock 0.35s ease-out forwards; }
@keyframes knock {
  0% { transform: rotate(0deg); }
  50% { transform: rotate(-48deg) translateX(-24px); }
  100% { transform: rotate(-34deg) translateX(-18px); }
}

/* Il rigole : il se secoue, ses bras gigotent, sa tête rebondit. */
.stickman.laugh .figure { animation: wobble 0.18s ease-in-out infinite alternate; }
@keyframes wobble {
  from { transform: rotate(-4deg); }
  to { transform: rotate(4deg); }
}
.stickman.laugh .arm { animation: flail 0.3s ease-in-out infinite alternate; }
.stickman.laugh .arm-r { animation-delay: 0.15s; }
@keyframes flail {
  from { transform: rotate(-30deg); }
  to { transform: rotate(30deg); }
}
.stickman.laugh .head { animation: bob 0.3s ease-in-out infinite alternate; }
@keyframes bob {
  from { transform: translateY(0); }
  to { transform: translateY(5px); }
}
</style>
