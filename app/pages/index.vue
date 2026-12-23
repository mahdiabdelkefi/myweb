<script setup lang="ts">
const experiences = [
  {
    to: '/reflexes',
    title: 'Test de réflexes',
    description: 'Clique dès que l’écran devient vert. Mesure ton temps en millisecondes.',
  },
  {
    to: '/frappe',
    title: 'Frappe rim',
    description: 'Tape le bonhomme. Assez fort, il tombe K.O. ; sinon, il rit de toi.',
  },
  {
    to: '/echecs',
    title: 'Puzzles d’échecs',
    description: 'Un exercice différent à chaque visite. Trouve le bon coup des Blancs.',
  },
]
</script>

<template>
  <section>
    <h1>Expériences interactives</h1>
    <p class="intro">Des petits jeux et expériences, avec mes propres idées et mon design.</p>
    <ul class="grid">
      <li v-for="exp in experiences" :key="exp.to">
        <NuxtLink :to="exp.to" class="card">
          <h2>{{ exp.title }}</h2>
          <p>{{ exp.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
h1 { font-size: 2.4rem; margin: 1rem 0 0.5rem; }
.intro { color: var(--muted); margin-bottom: 2rem; }
.grid { list-style: none; padding: 0; margin: 0; display: grid; gap: 1rem; }
.card {
  display: block; padding: 1.5rem; border-radius: 16px; background: var(--card);
  color: var(--ink); text-decoration: none; box-shadow: 0 2px 10px rgb(0 0 0 / 0.06);
}
.card h2 { margin: 0 0 0.4rem; }
.card p { margin: 0; color: var(--muted); }
</style>
