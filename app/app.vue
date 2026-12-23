<template>
  <div class="site">
    <header class="site-header">
      <NuxtLink to="/" class="logo">myweb</NuxtLink>
    </header>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style>
:root {
  --bg: #f6f3ee;
  --ink: #1d1b19;
  --muted: #6b655e;
  --accent: #e4572e;
  --card: #ffffff;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: var(--ink);
  background: var(--bg);
}
* { box-sizing: border-box; }
body { margin: 0; }
.site { min-height: 100vh; }
.site-header { padding: 1.25rem 2rem; }
.logo { font-weight: 800; font-size: 1.25rem; color: var(--ink); text-decoration: none; }
main { max-width: 760px; margin: 0 auto; padding: 1rem 1.5rem 4rem; }
button {
  font: inherit; font-weight: 700; padding: 0.8rem 1.4rem; border: 0;
  border-radius: 999px; background: var(--accent); color: #fff; cursor: pointer;
}
button:disabled { opacity: 0.5; cursor: default; }
</style>
