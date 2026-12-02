<template>
  <div
  class="min-h-screen text-black transition-colors duration-500">

    <!-- ================= Y COORDINATE DISPLAY ================= -->
    <div class="fixed bottom-4 right-4 z-50 rounded-full bg-green-600 text-white font-eng font-bold text-sm px-4 py-2 shadow-lg shadow-green-600/30">
      Y: {{ scrollY }}px
    </div>


    <!-- ================= WHO WE ARE ================= -->
    <section class="relative overflow-hidden bg-gradient-to-b from-green-100/70 to-white">

      <!-- animated blobs -->
      <div class="blob absolute -top-24 -left-24 w-96 h-96 rounded-full bg-green-300/40 blur-3xl"></div>
      <div class="blob-slow absolute -bottom-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-green-200/60 blur-3xl"></div>

      <div class="relative max-w-6xl mx-auto px-6 py-16 md:py-20">

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          <!-- Left -->
          <div>

            <span class="inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-eng font-bold text-sm px-4 py-2 shadow-lg shadow-green-600/30">
              <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              Who we are
            </span>

            <h1 class="mt-5 font-eng text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight">
              More than a computer store.
              <span class="text-green-600">We're your technology partner.</span>
            </h1>

            <p class="mt-5 text-sm md:text-base leading-7 text-black">
              At Micro Computer, we believe choosing technology should be simple,
              transparent, and convenient.
            </p>

            <p class="mt-3 text-sm md:text-base leading-7 text-black">
              Our goal is to connect customers with technology that matches their
              real needs, whether they are building a gaming PC, upgrading an
              office, starting university, or looking for reliable everyday computing.
            </p>

            <p class="mt-3 text-sm md:text-base leading-7 text-black">
              From product selection to after-sales assistance, we aim to provide a
              complete customer experience built around quality, useful information,
              and dependable service.
            </p>

            <!-- brand pill -->
            <div class="mt-7 inline-flex items-center gap-3 rounded-full bg-white border-2 border-green-600/20 pl-2 pr-6 py-2 shadow-lg shadow-green-600/10">
              <div class="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center font-eng font-black">
                MC
              </div>
              <div>
                <p class="font-eng text-sm font-bold text-green-700">Micro Computer</p>
                <p class="text-xs text-black">Technology made simple.</p>
              </div>
            </div>

          </div>


          <!-- Right visual -->
          <div class="relative">

            <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 to-green-500 p-8 min-h-[380px]
                        flex items-center justify-center shadow-xl shadow-green-600/30">

              <!-- decorative rings -->
              <div class="absolute w-72 h-72 rounded-full border border-white/20"></div>
              <div class="absolute w-52 h-52 rounded-full border border-white/20"></div>
              <div class="blob-slow absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/20 blur-2xl"></div>

              <div class="relative z-10 text-center">

                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor"
                     class="size-28 mx-auto text-white">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="icons.desktop" />
                </svg>

                <div class="mt-4 font-eng text-xl font-bold text-white">
                  Smart Technology
                </div>

                <p class="mt-1.5 text-sm text-white">
                  Built for your everyday needs
                </p>

              </div>

            </div>

            <!-- floating pill -->
            <div class="absolute -bottom-5 left-4 sm:-left-4 flex items-center gap-3 rounded-full bg-white border-2 border-green-600/20
                        pl-2 pr-6 py-2 shadow-xl shadow-green-600/20">
              <div class="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-5">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="icons.tick" />
                </svg>
              </div>
              <div>
                <p class="font-eng text-sm font-bold text-green-700">Trusted Service</p>
                <p class="text-xs text-black">Customer focused</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>


    <!-- ================= STATS ================= -->
    <section class="reveal max-w-6xl mx-auto px-6 pt-16">

      <div class="rounded-3xl bg-green-600 px-6 py-10 shadow-xl shadow-green-600/30">

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-y-8">

          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            class="text-center"
            :class="index !== 0 ? 'lg:border-l lg:border-white/25' : ''"
          >
            <div class="font-eng text-3xl md:text-4xl font-bold text-white">
              {{ stat.value }}
            </div>
            <p class="mt-1.5 text-sm text-white">
              {{ stat.label }}
            </p>
          </div>

        </div>

      </div>

    </section>


    <!-- ================= MISSION + VISION ================= -->
    <section class="reveal max-w-6xl mx-auto px-6 py-16">

      <div class="text-center max-w-2xl mx-auto">

        <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
          What drives us
        </span>

        <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
          Our Mission & Vision
        </h2>

        <p class="mt-3 text-sm md:text-base text-black">
          Building a better technology shopping experience for every customer.
        </p>

      </div>


      <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">

        <!-- Mission -->
        <div class="group relative overflow-hidden rounded-3xl bg-green-600 p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30 transition-all duration-300">

          <div class="blob-slow absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/20 blur-2xl"></div>

          <div class="relative">
            <div class="w-12 h-12 rounded-full bg-white text-green-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" :d="icons.flag" />
              </svg>
            </div>

            <h3 class="mt-6 font-eng text-xl font-bold text-white">
              Our Mission
            </h3>

            <p class="mt-3 text-sm md:text-base leading-7 text-white">
              To make quality computer technology accessible and easier to understand by
              providing dependable products, clear information, and helpful customer service.
            </p>
          </div>

        </div>


        <!-- Vision -->
        <div class="group rounded-3xl bg-white border-2 border-green-600/20 p-8
                    hover:bg-green-600 hover:border-green-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30
                    transition-all duration-300">

          <div class="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center
                      group-hover:bg-white group-hover:text-green-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" :d="icons.eye" />
            </svg>
          </div>

          <h3 class="mt-6 font-eng text-xl font-bold text-green-700 group-hover:text-white transition-colors">
            Our Vision
          </h3>

          <p class="mt-3 text-sm md:text-base leading-7 text-black group-hover:text-white transition-colors">
            To become a trusted technology destination where customers can confidently
            discover, purchase, and maintain the computers and technology they need.
          </p>

        </div>

      </div>

    </section>


    <!-- ================= WHAT WE PROVIDE ================= -->
    <section class="reveal max-w-6xl mx-auto px-6 pb-16">

      <div class="grid grid-cols-1 lg:grid-cols-[0.7fr_1fr] gap-12">

        <!-- Heading -->
        <div>

          <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
            What we provide
          </span>

          <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
            Everything you need for your computer.
          </h2>

          <p class="mt-4 text-sm md:text-base leading-7 text-black">
            We offer a broad range of technology products and services designed for
            different types of customers.
          </p>

          <router-link to="/shop">
            <button class="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-eng font-bold text-sm
                           px-6 py-3 shadow-lg shadow-green-600/30 hover:scale-105 transition-transform">
              Browse Products
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </button>
          </router-link>

        </div>


        <!-- Services -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div
            v-for="service in services"
            :key="service.title"
            class="group rounded-3xl bg-white border-2 border-green-600/20 p-6
                   hover:bg-green-600 hover:border-green-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30
                   transition-all duration-300"
          >

            <div class="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center
                        group-hover:bg-white group-hover:text-green-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-5">
                <path stroke-linecap="round" stroke-linejoin="round" :d="service.icon" />
              </svg>
            </div>

            <h3 class="mt-4 font-eng text-base font-bold text-green-700 group-hover:text-white transition-colors">
              {{ service.title }}
            </h3>

            <p class="mt-1.5 text-sm leading-6 text-black group-hover:text-white transition-colors">
              {{ service.description }}
            </p>

          </div>

        </div>

      </div>

    </section>


    <!-- ================= WHY MICRO COMPUTER ================= -->
    <section class="reveal max-w-6xl mx-auto px-6 pb-16">

      <div class="text-center">

        <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
          Why Micro Computer
        </span>

        <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
          Built around our customers
        </h2>

      </div>


      <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div
          v-for="(reason, index) in reasons"
          :key="reason.title"
          class="group relative overflow-hidden rounded-3xl bg-white border-2 border-green-600/20 p-6
                 hover:bg-green-600 hover:border-green-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30
                 transition-all duration-300"
        >

          <!-- big faded number -->
          <span class="absolute right-4 -top-2 font-eng text-6xl font-black leading-none select-none
                       text-green-600/10 group-hover:text-white/20 transition-colors">
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <div class="relative">

            <div class="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center
                        group-hover:bg-white group-hover:text-green-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-5">
                <path stroke-linecap="round" stroke-linejoin="round" :d="reason.icon" />
              </svg>
            </div>

            <h3 class="mt-5 font-eng text-base font-bold text-green-700 group-hover:text-white transition-colors">
              {{ reason.title }}
            </h3>

            <p class="mt-2 text-sm leading-6 text-black group-hover:text-white transition-colors">
              {{ reason.description }}
            </p>

          </div>

        </div>

      </div>

    </section>


    <!-- ================= OUR PROMISE ================= -->
    <section class="bg-green-50">

      <div class="reveal max-w-6xl mx-auto px-6 py-16">

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>

            <span class="inline-block rounded-full bg-green-600 text-white font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
              Our promise
            </span>

            <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
              Technology should be simple and reliable.
            </h2>

            <p class="mt-4 text-sm md:text-base leading-7 text-black">
              We focus on making every step easier — from finding the right product
              to receiving support after your purchase.
            </p>

            <div class="mt-7 space-y-5">

              <div
                v-for="item in promises"
                :key="item.title"
                class="flex gap-4"
              >

                <div class="w-10 h-10 shrink-0 rounded-full bg-green-600 text-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" :d="icons.tick" />
                  </svg>
                </div>

                <div>
                  <h3 class="font-eng text-base font-bold text-green-700">
                    {{ item.title }}
                  </h3>
                  <p class="mt-1 text-sm leading-6 text-black">
                    {{ item.description }}
                  </p>
                </div>

              </div>

            </div>

          </div>


          <!-- Right card -->
          <div class="rounded-3xl bg-white border-2 border-green-600/20 p-8 shadow-xl shadow-green-600/10">

            <div class="flex items-center justify-between gap-4">

              <div>
                <p class="font-eng text-xs font-bold uppercase tracking-widest text-green-700">
                  Customer care
                </p>
                <h3 class="mt-1 font-eng text-xl font-bold text-black">
                  We're here when you need us.
                </h3>
              </div>

              <div class="w-12 h-12 shrink-0 rounded-full bg-green-600 text-white flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="icons.chat" />
                </svg>
              </div>

            </div>


            <div class="mt-7 space-y-3">

              <div
                v-for="care in careList"
                :key="care"
                class="flex items-center justify-between rounded-full border-2 border-green-600/20 pl-5 pr-2 py-2
                       hover:bg-green-600/5 hover:border-green-600 transition-all"
              >
                <span class="text-sm font-semibold text-black">{{ care }}</span>
                <span class="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" :d="icons.tick" />
                  </svg>
                </span>
              </div>

            </div>


            <router-link to="/contact">
              <button class="mt-7 w-full rounded-full bg-green-600 text-white font-eng font-bold text-sm py-3.5
                             shadow-lg shadow-green-600/30 hover:bg-green-700 hover:scale-[1.01] transition-all">
                Contact Our Team
              </button>
            </router-link>

          </div>

        </div>

      </div>

    </section>


    <!-- ================= CTA ================= -->
    <section class="reveal max-w-6xl mx-auto px-6 py-16">

      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 to-green-500 p-8 md:p-12 text-center">

        <div class="blob-slow absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/20 blur-2xl"></div>
        <div class="blob absolute -left-16 -bottom-24 w-56 h-56 rounded-full bg-white/10 blur-2xl"></div>

        <div class="relative">

          <span class="inline-block rounded-full bg-white text-green-600 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
            Start your journey
          </span>

          <h2 class="mt-4 font-eng text-2xl md:text-3xl font-bold tracking-tight text-white">
            Find the right technology for you.
          </h2>

          <p class="mt-3 max-w-xl mx-auto text-sm md:text-base text-white">
            Explore our products or talk with our team if you need help choosing
            the right computer.
          </p>

          <div class="mt-7 flex flex-col sm:flex-row justify-center gap-3">

            <router-link to="/shop">
              <button class="w-full rounded-full bg-white text-green-600 font-eng font-bold text-sm px-7 py-3 shadow-lg hover:scale-105 transition-transform">
                Shop Now
              </button>
            </router-link>

            <router-link to="/contact">
              <button class="w-full rounded-full border-2 border-white text-white font-eng font-bold text-sm px-7 py-3
                             hover:bg-white hover:text-green-600 transition">
                Contact Us
              </button>
            </router-link>

          </div>

        </div>

      </div>

    </section>


    <!-- ================= FOOTER ================= -->
    <Footer />

  </div>
</template>


<script>
import Footer from '../footer/Footer.vue'
import {icons,stats,services,reasons,promises,careList,} from './handleAboutpage/About.js'
import {useScrollEffects} from "./handleAboutpage/scrollY.js"
export default {
  name: 'AboutUs',
  components: {Footer},
  setup() {
    const { scrollY } = useScrollEffects()
    return {
      icons,
      stats,
      services,
      reasons,
      promises,
      careList,
      scrollY
    }
  }
}
</script>


<style scoped>
@keyframes blobMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(40px, 30px) scale(1.15); }
}

.blob      { animation: blobMove 9s ease-in-out infinite; }
.blob-slow { animation: blobMove 14s ease-in-out infinite reverse; }

/* scroll reveal: fade only, no Y movement */
.reveal {
  opacity: 0;
  transition: opacity 0.8s ease;
}

.reveal-show {
  opacity: 1;
}
</style>