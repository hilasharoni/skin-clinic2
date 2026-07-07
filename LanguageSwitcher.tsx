@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: "Frank Ruhl Libre", serif;
  --font-body: "Assistant", sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  @apply bg-cream text-charcoal font-body antialiased;
}

/* Respect reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}

/* Visible keyboard focus ring, brand-colored */
:focus-visible {
  outline: 2px solid #B08D57;
  outline-offset: 3px;
}

/* Eyebrow label style used across the site (small caps, wide tracking) */
.eyebrow {
  @apply text-xs tracking-widest2 uppercase text-gold font-semibold;
}

/* Signature element: a molecular hairline divider.
   A thin gold line punctuated with small circular "bond" nodes —
   nods to the biotech background without being a literal icon. */
.molecular-divider {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
}
.molecular-divider::before,
.molecular-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, #B08D57, transparent);
}
.molecular-divider .node {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: #B08D57;
}

/* RTL-aware helpers: use logical properties throughout components instead
   of left/right utilities so the entire layout mirrors automatically. */
[dir="rtl"] .flip-x {
  transform: scaleX(-1);
}
