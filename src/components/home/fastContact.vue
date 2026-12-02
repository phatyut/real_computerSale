<template>
  <div class="bg-green-700 text-white shadow-md">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2 text-sm sm:flex-row sm:px-6"
    >
      <!-- Phone numbers -->
      <div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span class="flex items-center gap-2 font-semibold uppercase tracking-wide text-green-100">
          <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
              <path
                d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"
              />
            </svg>
          </span>
          Tel
        </span>
        <p>1-800-123-4567</p>
        <span class="hidden h-4 w-px bg-white/30 md:block"></span>
        <p>1-800-123-4567</p>
        <span class="hidden h-4 w-px bg-white/30 md:block"></span>
        <p>1-800-123-4567</p>
      </div>

      <!-- Social icons -->
      <div class="flex items-center gap-2">
        <span class="mr-1 hidden text-xs font-semibold uppercase tracking-wide text-green-100 sm:inline">
          Follow us
        </span>
        <a
          href="#"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-green-700"
        >
          <font-awesome-icon icon="fa-brands fa-facebook" class="text-[16px]" />
        </a>
        <a
          href="#"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-green-700"
        >
          <font-awesome-icon icon="fa-brands fa-twitter" class="text-[16px]" />
        </a>
        <a
          href="#"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-green-700"
        >
          <font-awesome-icon icon="fa-brands fa-instagram" class="text-[16px]" />
        </a>
        <a
          href="#"
          class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-green-700"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin" class="text-[16px]" />
        </a>
      </div>

      <!-- Location button -->
      <router-link
        to="/location"
        class="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-semibold text-green-700 shadow transition hover:bg-green-50 hover:shadow-lg"
      >
        <!-- Icon with scale animation and pulse ring -->
        <span class="relative flex h-6 w-6 items-center justify-center">
          <span class="pulse-ring absolute inset-0 rounded-full bg-green-500/40"></span>
          <font-awesome-icon
            icon="fa-solid fa-location-dot"
            class="scale-anim relative text-[16px]"
          />
        </span>
        Location
      </router-link>
    </div>
  </div>
</template>

<style scoped>
/* Icon grows and shrinks */
.scale-anim {
  animation: iconScale 1.4s ease-in-out infinite;
}
@keyframes iconScale {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.35);
  }
}

/* Soft ring that expands and fades */
.pulse-ring {
  animation: ringPulse 1.4s ease-out infinite;
}
@keyframes ringPulse {
  0% {
    transform: scale(0.6);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scale-anim,
  .pulse-ring {
    animation: none;
  }
}
</style>