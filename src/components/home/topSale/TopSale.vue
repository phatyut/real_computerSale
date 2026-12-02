<template>
  <div class="min-h-screen bg-white text-black">

    <!-- ================= HEADER ================= -->
    <section class="relative overflow-hidden bg-gradient-to-b from-green-100/70 to-white">

      <!-- animated blobs -->
      <div class="blob absolute -top-24 -left-24 w-96 h-96 rounded-full bg-green-300/40 blur-3xl"></div>
      <div class="blob-slow absolute -bottom-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-green-200/60 blur-3xl"></div>

      <div class="relative max-w-3xl mx-auto px-6 pt-24 pb-12 text-center">

        <span class="inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-eng font-bold text-sm px-4 py-2 shadow-lg shadow-green-600/30">
          <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          Limited time offer
        </span>

        <h1 class="mt-5 font-eng text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight">
          Base <span class="text-green-600">Sale</span>
        </h1>

        <p class="mt-3 font-eng text-base font-bold text-green-700">
          Best laptop deals at special prices
        </p>

        <p class="mt-2 text-sm leading-6 text-black">
          Choose from our top laptops with up to 20% off. Every item comes with a
          warranty, and the sale ends on the date shown on each card.
        </p>

        <!-- check pills -->
        <div class="mt-6 flex flex-wrap justify-center gap-2">
          <span
            v-for="point in points"
            :key="point"
            class="inline-flex items-center gap-2 rounded-full bg-white border-2 border-green-600/20 pl-1.5 pr-4 py-1.5
                   text-sm font-semibold text-black shadow-sm"
          >
            <span class="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="size-3.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </span>
            {{ point }}
          </span>
        </div>

      </div>
    </section>


    <!-- ================= CARD GRID ================= -->
    <section class="max-w-6xl mx-auto px-6 pb-4">

      <div class="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <div
          v-for="sale in baseSale"
          :key="sale.id"
          class="group relative w-full overflow-hidden rounded-3xl border-2 border-green-600/20 bg-white shadow-lg shadow-green-600/10
                 transition-all duration-300 hover:-translate-y-1 hover:border-green-600 hover:shadow-xl hover:shadow-green-600/25"
        >

          <!-- IMAGE (click to zoom) -->
          <div
            class="relative h-44 cursor-zoom-in overflow-hidden bg-green-50"
            @click="openZoom(sale)"
          >
            <img
              :src="sale.image"
              :alt="sale.name"
              class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <!-- Badge top-left -->
            <span class="pointer-events-none absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 font-eng text-xs font-bold uppercase text-white shadow-lg shadow-green-600/30">
              {{ sale.badge }}
            </span>

            <!-- Heart top-right -->
            <button
              @click.stop="toggleFavorite(sale)"
              class="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-base shadow-lg transition hover:scale-110"
              :class="sale.favorite ? 'text-red-500' : 'text-green-600/40'"
            >
              ♥
            </button>

            <!-- Discount bottom-left -->
            <span class="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 font-eng text-sm font-bold text-green-700 shadow-lg">
              -{{ discountOf(sale) }}%
            </span>

            <!-- Zoom hint bottom-right -->
            <span class="pointer-events-none absolute bottom-3 right-3 rounded-full bg-green-600 px-3 py-1 text-[11px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
              🔍 Zoom
            </span>
          </div>

          <!-- CONTENT -->
          <div class="p-4">

            <span class="inline-block rounded-full bg-green-600/10 px-2.5 py-0.5 font-eng text-[11px] font-bold uppercase tracking-widest text-green-700">
              {{ sale.brand }}
            </span>

            <h2 class="mt-1.5 font-eng text-lg font-bold capitalize text-black">
              {{ sale.name }}
            </h2>

            <!-- SPECS -->
            <div class="mt-3 grid grid-cols-3 gap-1.5">
              <div
                v-for="spec in specsOf(sale)"
                :key="spec.label"
                class="rounded-2xl bg-green-50 px-1.5 py-2 text-center"
              >
                <p class="font-eng text-[11px] font-bold text-green-700">{{ spec.label }}</p>
                <p class="text-xs font-bold text-black">{{ spec.value }}</p>
              </div>
            </div>

            <!-- DESCRIPTION + SEE MORE -->
            <div class="mt-3 rounded-2xl bg-green-50 px-3.5 py-3">

              <p class="font-eng text-[11px] font-bold uppercase tracking-widest text-green-700">
                Description
              </p>

              <p
                class="mt-1 text-xs leading-5 text-black"
                :class="sale.expanded ? '' : 'line-clamp-2'"
              >
                {{ sale.description }}
              </p>

              <button
                v-if="sale.description.length > 90"
                @click="toggleExpand(sale)"
                class="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white border border-green-600/30 px-3 py-1
                       font-eng text-xs font-bold text-green-700 transition hover:bg-green-600 hover:text-white hover:border-green-600"
              >
                {{ sale.expanded ? 'See less' : 'See more' }}
                <span
                  class="text-[9px] transition-transform duration-300"
                  :class="sale.expanded ? 'rotate-180' : ''"
                >▼</span>
              </button>

            </div>

            <!-- DASHED DIVIDER WITH NOTCHES -->
            <div class="relative my-4">
              <div class="border-t-2 border-dashed border-green-600/30"></div>
              <span class="absolute -left-[26px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-green-600/20 bg-white"></span>
              <span class="absolute -right-[26px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-green-600/20 bg-white"></span>
            </div>

            <!-- PRICE -->
            <div class="flex items-end justify-between gap-2">

              <div class="min-w-0">
                <p class="text-xs text-black line-through">
                  {{ formatPrice(sale.oldPrice) }}$
                </p>
                <p class="truncate font-eng text-xl font-bold text-green-600">
                  {{ formatPrice(sale.price) }}$
                </p>
              </div>

              <div class="shrink-0 rounded-full bg-green-600/10 px-3 py-1 text-right text-[11px] font-semibold leading-tight text-green-700">
                <p>Ended</p>
                <p>{{ sale.endDate }}</p>
              </div>

            </div>

            <!-- BUTTONS -->
            <div class="mt-4 flex gap-2">

              <button
                class="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-green-600 py-2.5 font-eng text-sm font-bold text-white
                       shadow-lg shadow-green-600/30 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-xl active:translate-y-0 active:scale-95"
              >
                <span class="text-base leading-none">+</span>
                BUY
              </button>

              <button
                class="cursor-pointer rounded-full border-2 border-green-600 px-5 py-2.5 font-eng text-sm font-bold text-green-600
                       transition hover:bg-green-600 hover:text-white active:scale-95"
              >
                More
              </button>

            </div>

          </div>
        </div>

      </div>

    </section>


    <!-- ================= SEE MORE SECTION ================= -->
    <section class="mx-auto flex w-full max-w-xl flex-col items-center px-6 py-14 text-center">

      <div class="flex w-full items-center gap-4">
        <span class="h-px flex-1 bg-green-600/20"></span>
        <span class="rounded-full bg-green-600 px-4 py-1 font-eng text-xs font-bold uppercase tracking-widest text-white">
          More deals
        </span>
        <span class="h-px flex-1 bg-green-600/20"></span>
      </div>

      <h3 class="mt-6 font-eng text-2xl font-bold tracking-tight text-black">
        Want to see more laptops?
      </h3>

      <p class="mt-3 text-sm leading-6 text-black">
        We add new laptop deals every week. Brands like Dell, HP, Lenovo, Asus,
        Acer, and MSI come with warranty and free delivery. Open the full list
        to find the best price for you before the sale ends.
      </p>

      <button
        @click="btnToShop"
        class="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-green-600 px-8 py-3 font-eng text-sm font-bold text-white
               shadow-lg shadow-green-600/30 transition hover:scale-105 hover:bg-green-700 active:scale-95"
      >
        See more
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
             class="size-4 transition-transform group-hover:translate-x-1">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
        </svg>
      </button>

    </section>


    <!-- ================= ZOOM POPUP ================= -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="zoomed"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        @click.self="closeZoom"
      >
        <!-- Close button -->
        <button
          @click="closeZoom"
          class="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-green-600 text-lg font-bold text-white
                 shadow-lg shadow-green-600/40 transition hover:scale-110 hover:bg-green-700"
        >
          ✕
        </button>

        <div class="flex max-h-full max-w-4xl flex-col items-center gap-3">
          <img
            :src="zoomed.image"
            :alt="zoomed.name"
            class="max-h-[80vh] w-auto max-w-full rounded-3xl border-4 border-white bg-white object-contain shadow-2xl"
          />
          <p class="rounded-full bg-white px-5 py-2 text-center font-eng text-sm font-bold text-green-700 shadow-lg">
            {{ zoomed.brand }} {{ zoomed.name }}
          </p>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const router = useRouter()
    const zoomed = ref(null)

    // header check pills
    const points = ['Genuine products', 'Warranty included', 'Fast delivery']

    const baseSale = ref([
      {
        id: 1, name: 'dell', brand: 'Dell', badge: 'test',
        image: '/img/images.jpg',
        cpu: 'core9', ram: '8GB', ssd: '2 TB',
        price: 2169999.69, oldPrice: 2333333, endDate: '10/26/2026',
        description: 'Powerful Dell laptop for work and study. Fast core9 processor, 2 TB of storage for all your files, and a long-lasting battery. Comes with a one-year warranty and free delivery.',
        expanded: false, favorite: false,
      },
      {
        id: 2, name: 'pavilion', brand: 'HP', badge: 'new',
        image: '/img/images.jpg',
        cpu: 'i7', ram: '16GB', ssd: '512GB',
        price: 780, oldPrice: 900, endDate: '11/01/2026',
        description: 'Slim and light HP Pavilion with a bright display. Great for office tasks, video calls, and light editing. Includes a one-year warranty.',
        expanded: false, favorite: false,
      },
      {
        id: 3, name: 'ideapad', brand: 'Lenovo', badge: 'hot',
        image: '/img/images.jpg',
        cpu: 'Ryzen 5', ram: '8GB', ssd: '512GB',
        price: 610, oldPrice: 699, endDate: '11/05/2026',
        description: 'Reliable Lenovo IdeaPad for everyday use. Smooth performance with the Ryzen 5 processor and a comfortable keyboard for long typing sessions.',
        expanded: false, favorite: false,
      },
      {
        id: 4, name: 'vivobook', brand: 'Asus', badge: 'sale',
        image: '/img/images.jpg',
        cpu: 'i5', ram: '8GB', ssd: '256GB',
        price: 650, oldPrice: 740, endDate: '11/10/2026',
        description: 'Stylish Asus VivoBook with a thin body and fast SSD. A good choice for students and home use.',
        expanded: false, favorite: false,
      },
    ])

    const formatPrice = (n) =>
      Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    const discountOf = (sale) =>
      Math.round((1 - sale.price / sale.oldPrice) * 100)

    // CPU / RAM / SSD boxes
    const specsOf = (sale) => [
      { label: 'CPU', value: sale.cpu },
      { label: 'RAM', value: sale.ram },
      { label: 'SSD', value: sale.ssd },
    ]

    const toggleFavorite = (sale) => {
      sale.favorite = !sale.favorite
    }

    const toggleExpand = (sale) => {
      sale.expanded = !sale.expanded
    }

    const btnToShop = () => {
      router.push('/shop')
    }

    // ----- Zoom -----
    const openZoom = (sale) => {
      zoomed.value = sale
    }

    const closeZoom = () => {
      zoomed.value = null
    }

    const onKeydown = (e) => {
      if (e.key === 'Escape') closeZoom()
    }

    // stop the page from scrolling behind the popup
    watch(zoomed, (val) => {
      document.body.style.overflow = val ? 'hidden' : ''
    })

    onMounted(() => window.addEventListener('keydown', onKeydown))
    onUnmounted(() => {
      window.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    })

    return {
      baseSale,
      points,
      zoomed,
      formatPrice,
      discountOf,
      specsOf,
      toggleFavorite,
      toggleExpand,
      btnToShop,
      openZoom,
      closeZoom,
    }
  },
}
</script>

<style scoped>
@keyframes blobMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(40px, 30px) scale(1.15); }
}

.blob      { animation: blobMove 9s ease-in-out infinite; }
.blob-slow { animation: blobMove 14s ease-in-out infinite reverse; }
</style>