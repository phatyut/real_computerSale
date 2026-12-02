<template>
  <div class="w-full pt-3">
    <div
      class="relative h-38 w-full overflow-hidden"
      @touchstart="onTouchStart"
      @touchend="onTouchEnd"
    >
     <!-- <div class=" rounded px-3 py-1 text-sm">
        {{ current + 1 }} / {{ slides.length }}
      </div> -->
      <div
        class="flex h-full transition-transform duration-700 ease-in-out"
        :style="{ transform: `translateX(-${current * 100}%)` }"
      >
        <section
          v-for="(s, i) in slides"
          :key="s.id"
          class="min-w-full h-full flex items-center justify-center text-white px-12"
          :class="s.bg"
        >
          <div
            class="max-w-5xl w-full flex items-center justify-between gap-6 transition-all duration-700"
            :class="current === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
          >
            <div>
              <p class="uppercase tracking-widest text-xs opacity-80">{{ s.tag }}</p>
              <h1 class="text-2xl md:text-4xl font-extrabold my-1">{{ s.title }}</h1>
              <p class="text-sm opacity-90 mb-3">{{ s.text }}</p>
              <button class="bg-white text-green-700 text-sm font-semibold px-4 py-1.5 rounded hover:bg-green-50">
                {{ s.button }}
              </button>
            </div>

            <div class="hidden sm:flex flex-col items-center">
              <div class="text-6xl md:text-7xl font-black leading-none">{{ s.discount }}</div>
              <div class="text-xs uppercase tracking-widest opacity-80 mt-1">{{ s.note }}</div>
            </div>
          </div>
        </section>
      </div>

      <!-- Arrows -->
      <button
        @click="prev"
        class="absolute left-2 top-1/2 -translate-y-1/2 z-0 bg-white/80 hover:bg-white text-green-700 rounded-full w-8 h-8"
      >‹</button>
      <button
        @click="next"
        class="absolute right-2 top-1/2 -translate-y-1/2 z-0 bg-white/80 hover:bg-white text-green-700 rounded-full w-8 h-8"
      >›</button>

      <!-- Dots -->
      <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-0 flex gap-2">
        <button
          v-for="(s, i) in slides"
          :key="s.id"
          @click="goTo(i)"
          class="h-2 rounded-full transition-all"
          :class="current === i ? 'w-6 bg-white' : 'w-2 bg-white/50'"
        ></button>
      </div>

      <!-- Autoplay progress -->
      <div class="absolute bottom-0 left-0 h-1 bg-white/80 z-0" :style="{ width: progress + '%' }"></div>
    </div>

  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from "vue";

export default {
  name: "SaleSlidePage",
  setup() {
    const avatars = [
      "https://img.daisyui.com/images/profile/demo/batperson@192.webp",
      "https://img.daisyui.com/images/profile/demo/spiderperson@192.webp",
      "https://img.daisyui.com/images/profile/demo/averagebulk@192.webp",
    ];

    const slides = [
  { id: 1, tag: "Flash Sale", title: "Laptops up to 40% OFF", text: "Limited stock. Today only.", button: "Shop Laptops", discount: "40%", note: "Off today", bg: "bg-green-700" },
  { id: 2, tag: "New Deal", title: "Accessories from $5", text: "Mouse, keyboard, cables and more.", button: "View Accessories", discount: "$5", note: "Starting price", bg: "bg-green-700" },
  { id: 3, tag: "Weekend Offer", title: "Buy 2 Get 1 Free", text: "On selected items only.", button: "See Offer", discount: "B2G1", note: "This weekend", bg: "bg-green-700" },
  { id: 4, tag: "Last Chance", title: "Clearance Sale", text: "Everything must go.", button: "Shop Clearance", discount: "70%", note: "Up to", bg: "bg-green-700" },
];

    const current = ref(0);
    const progress = ref(0);
    const DURATION = 5000;
    let timer = null;
    let startX = 0;

    const goTo = (i) => {
      current.value = i;
      restart();
    };
    const next = () => goTo((current.value + 1) % slides.length);
    const prev = () => goTo((current.value - 1 + slides.length) % slides.length);

    const restart = () => {
      clearInterval(timer);
      progress.value = 0;
      const step = 50;
      timer = setInterval(() => {
        progress.value += (step / DURATION) * 100;
        if (progress.value >= 100) next();
      }, step);
    };

    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    const onTouchStart = (e) => (startX = e.changedTouches[0].clientX);
    const onTouchEnd = (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 50) diff < 0 ? next() : prev();
    };

    onMounted(() => {
      window.addEventListener("keydown", onKey);
      restart();
    });
    onBeforeUnmount(() => {
      window.removeEventListener("keydown", onKey);
      clearInterval(timer);
    });

    return { avatars, slides, current, progress, goTo, next, prev, onTouchStart, onTouchEnd };
  },
};
</script>