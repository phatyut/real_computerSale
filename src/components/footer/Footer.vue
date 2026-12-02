<template>
  <footer class="bg-white ">

    <!-- ================= CARD ================= -->
    <div class="relative max-w-full mx-auto overflow-hidden  bg-white
                shadow-xl shadow-green-600/10">

      <!-- geometric line pattern (decoration) -->
      <svg
        class="pointer-events-none absolute right-0 top-0 h-64 w-96 text-green-600 opacity-[0.12]"
        viewBox="0 0 400 260" fill="none" stroke="currentColor" stroke-width="1.2"
      >
        <path d="M200 0 H400 V200 H200 Z" />
        <path d="M200 0 L400 200 M400 0 L200 200" />
        <path d="M300 0 L400 100 L300 200 L200 100 Z" />
        <path d="M200 100 H400 M300 0 V200" />
        <path d="M120 0 L320 260" />
      </svg>

      <svg
        class="pointer-events-none absolute bottom-16 left-[28%] h-48 w-72 text-green-600 opacity-[0.12]"
        viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="1.2"
      >
        <path d="M0 200 V40 H160 V200" />
        <path d="M0 40 L160 200 M160 40 L0 200" />
        <path d="M80 40 L160 120 L80 200 L0 120 Z" />
        <path d="M160 120 H300 L220 200" />
      </svg>


      <!-- ================= MAIN ================= -->
      <div class="relative grid grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-y-10 px-8 pt-10 pb-10">

        <!-- Brand + payments -->
        <div class="col-span-2 lg:col-span-1 lg:pr-8 ">

          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-green-600 text-white flex items-center justify-center
                        font-eng font-black text-lg shadow-lg shadow-green-600/30">
              MC
            </div>
            <div class="font-eng font-bold text-xl leading-tight text-black uppercase">
              Micro<br />
              <span class="text-green-600 normal-case">Computer</span>
            </div>
          </div>

          <p class="mt-5 text-sm leading-6 text-black max-w-xs">
            Powerful performance for work, play and everything.
          </p>

          <p class="mt-6 mb-3 text-sm text-black">We Accept</p>

          <div class="flex flex-wrap gap-2.5">

            <!-- Visa -->
            <div class="pay-chip">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32" class="h-6 w-auto rounded">
                <rect width="48" height="32" rx="4" fill="#1a1f71" />
                <text x="50%" y="58%" text-anchor="middle" fill="white" font-size="14" font-family="Arial" font-weight="bold">VISA</text>
              </svg>
            </div>

            <!-- MasterCard -->
            <div class="pay-chip">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32" class="h-6 w-auto rounded">
                <rect width="48" height="32" rx="4" fill="white" />
                <circle cx="18" cy="16" r="10" fill="#eb001b" />
                <circle cx="30" cy="16" r="10" fill="#f79e1b" fill-opacity="0.9" />
              </svg>
            </div>

            <!-- PayPal -->
            <div class="pay-chip">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32" class="h-6 w-auto rounded">
                <rect width="48" height="32" rx="4" fill="#003087" />
                <text x="50%" y="58%" text-anchor="middle" fill="white" font-size="11" font-family="Arial" font-weight="bold">PayPal</text>
              </svg>
            </div>

            <!-- Apple Pay -->
            <div class="pay-chip">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32" class="h-6 w-auto rounded">
                <rect width="48" height="32" rx="4" fill="black" />
                <text x="50%" y="58%" text-anchor="middle" fill="white" font-size="10" font-family="Arial" font-weight="bold">Apple Pay</text>
              </svg>
            </div>

            <!-- Google Pay -->
            <div class="pay-chip">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32" class="h-6 w-auto rounded">
                <rect width="48" height="32" rx="4" fill="white" />
                <text x="50%" y="58%" text-anchor="middle" fill="#4285F4" font-size="11" font-family="Arial" font-weight="bold">G Pay</text>
              </svg>
            </div>

          </div>
        </div>

        <!-- Link columns -->
        <div
          v-for="column in columns"
          :key="column.title"
          class="lg:border-l lg:border-green-600/15 lg:pl-8"
        >

          <h3 class="font-eng text-lg font-bold text-green-600 mb-5">
            {{ column.title }}
          </h3>

          <ul class="space-y-3.5">
            <li v-for="link in column.links" :key="link.label">
              <a
                :href="link.href"
                class="inline-block border-b border-green-600/30 pb-0.5 text-sm text-black
                       hover:border-green-600 hover:text-green-700 transition-all duration-300"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>

        </div>

      </div>


      <!-- glowing line -->
      <div class="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent
                  shadow-[0_0_14px_rgba(34,197,94,0.9)]"></div>


      <!-- ================= BOTTOM BAR ================= -->
      <div class="relative flex flex-col sm:flex-row items-center justify-between gap-3 bg-green-50/70 px-8 py-4">

        <p class="text-sm text-black">
          © 2026 Micro computer. All rights reserved.
        </p>

        <button
          @click="scrollTop"
          class="group inline-flex items-center gap-2 rounded-full border border-green-600/30 bg-white
                 pl-4 pr-1.5 py-1.5 font-eng text-sm font-semibold text-green-700
                 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300"
        >
          Back to Top
          <span
            class="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center
                   group-hover:bg-white group-hover:text-green-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 19.5v-15m0 0-6.75 6.75M12 4.5l6.75 6.75" />
            </svg>
          </span>
        </button>

      </div>

    </div>
  </footer>
</template>


<script setup>
const columns = [
  {
    title: 'Company Info',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Store Locations', href: '#' }
    ]
  },
  {
    title: 'Customer Support',
    links: [
      { label: 'FAQs', href: '#' },
      { label: 'Warranty & Returns', href: '#' },
      { label: 'Contact Us', href: '#' }
    ]
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Laptops', href: '#' },
      { label: 'Desktops', href: '#' },
      { label: 'Components', href: '#' },
      { label: 'Accessories', href: '#' },
      { label: 'Deals', href: '#' }
    ]
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Shipping Policy', href: '#' }
    ]
  }
]

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>


<style scoped>
/* payment chip */
.pay-chip {
  border-radius: 0.5rem;
  border: 1px solid rgb(22 163 74 / 0.25);
  padding: 3px;
  background: white;
  box-shadow: 0 2px 6px rgb(22 163 74 / 0.12);
  cursor: pointer;
  transition: all 0.3s;
}
.pay-chip:hover {
  transform: translateY(-3px) scale(1.1);
  border-color: rgb(22 163 74);
  box-shadow: 0 8px 16px rgb(22 163 74 / 0.25);
}
</style>