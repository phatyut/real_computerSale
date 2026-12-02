<template>
  <div class="min-h-screen bg-white text-black">

    <!-- ================= HERO ================= -->
    <section class="relative overflow-hidden bg-gradient-to-b from-green-100/70 to-white">

      <!-- animated blobs -->
      <div class="blob absolute -top-24 -left-24 w-96 h-96 rounded-full bg-green-300/40 blur-3xl"></div>
      <div class="blob-slow absolute -bottom-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-green-200/60 blur-3xl"></div>

      <div class="relative max-w-4xl mx-auto px-6 pt-16 pb-32 text-center">

        <!-- same look as the active menu pill -->
        <span class="inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-eng font-bold text-sm px-4 py-2 shadow-lg shadow-green-600/30">
          <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          Support Center
        </span>

        <h1 class="mt-5 font-eng text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight">
          How can we
          <span class="text-green-600">help you today?</span>
        </h1>

        <p class="mt-3 text-base text-black">
          Find answers, track orders, and get support in seconds.
        </p>

      </div>
    </section>


    <!-- ================= CONTACT PILLS (overlap hero) ================= -->
    <section class="relative -mt-20 max-w-5xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div
          v-for="info in contactInfo"
          :key="info.label"
          class="group flex items-center gap-3 bg-white border-2 border-green-600/20 rounded-full
                 pl-3 pr-6 py-3 shadow-lg shadow-green-600/10 cursor-pointer
                 hover:bg-green-600 hover:border-green-600 hover:-translate-y-1
                 transition-all duration-300"
        >
          <div
            class="w-11 h-11 shrink-0 rounded-full bg-green-600 text-white flex items-center justify-center
                   group-hover:bg-white group-hover:text-green-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="info.icon" />
            </svg>
          </div>
          <div class="min-w-0">
            <p class="font-eng text-[11px] font-bold uppercase tracking-wider text-green-700 group-hover:text-white transition-colors">
              {{ info.label }}
            </p>
            <p class="text-sm font-semibold text-black group-hover:text-white truncate transition-colors">
              {{ info.value }}
            </p>
          </div>
        </div>

      </div>
    </section>


    <!-- ================= SUPPORT CATEGORIES (BENTO) ================= -->
    <section class="max-w-5xl mx-auto px-6 py-16">

      <div class="max-w-xl">
        <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
          Topics
        </span>
        <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
          What do you need help with?
        </h2>
      </div>

      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div
          v-for="(category, index) in categories"
          :key="category.title"
          class="group relative overflow-hidden rounded-3xl p-6 cursor-pointer transition-all duration-300
                 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-600/30"
          :class="index === 0
            ? 'lg:col-span-2 bg-green-600'
            : 'bg-white border-2 border-green-600/20 hover:bg-green-600 hover:border-green-600'"
        >

          <!-- big faded number -->
          <span
            class="absolute right-4 -top-2 font-eng text-6xl font-black leading-none select-none transition-colors"
            :class="index === 0
              ? 'text-white/20'
              : 'text-green-600/10 group-hover:text-white/20'"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <div class="relative">

            <!-- icon circle -->
            <div
              class="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
              :class="index === 0
                ? 'bg-white text-green-600'
                : 'bg-green-600 text-white group-hover:bg-white group-hover:text-green-600'"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-5">
                <path stroke-linecap="round" stroke-linejoin="round" :d="category.icon" />
              </svg>
            </div>

            <h3
              class="mt-5 font-eng text-lg font-bold transition-colors"
              :class="index === 0
                ? 'text-white'
                : 'text-green-700 group-hover:text-white'"
            >
              {{ category.title }}
            </h3>

            <p
              class="mt-1.5 text-sm leading-6 transition-colors"
              :class="index === 0
                ? 'text-white'
                : 'text-black group-hover:text-white'"
            >
              {{ category.description }}
            </p>

            <!-- pill button like the menu -->
            <div
              class="mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 font-eng text-sm font-bold
                     transition-all duration-300"
              :class="index === 0
                ? 'bg-white text-green-600'
                : 'border border-green-600/30 text-green-600 group-hover:bg-white group-hover:border-white'"
            >
              Learn more
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
                   class="size-4 group-hover:translate-x-1 transition-transform">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </div>

          </div>
        </div>

      </div>

    </section>


    <!-- ================= FAQ ================= -->
    <section class="bg-white">
      <div class="max-w-5xl mx-auto px-6 pb-16 grid grid-cols-1 lg:grid-cols-5 gap-10">

        <!-- left -->
        <div class="lg:col-span-2">
          <div class="lg:sticky lg:top-28">

            <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
              FAQ
            </span>

            <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
              Frequently asked questions
            </h2>

            <p class="mt-3 text-sm text-black">
              Quick answers to the questions we hear the most.
            </p>

            <div class="mt-6 rounded-3xl bg-green-600 p-5 shadow-lg shadow-green-600/30">
              <p class="font-eng font-bold text-white">Still have questions?</p>
              <p class="mt-1 text-white text-xs">Our team usually replies quickly.</p>
              <button class="mt-3 rounded-full bg-white text-green-600 font-eng font-bold text-sm px-5 py-2 hover:scale-105 transition">
                Contact us
              </button>
            </div>

          </div>
        </div>

        <!-- right -->
        <div class="lg:col-span-3 space-y-3">

          <div
            v-for="(faq, index) in faqs"
            :key="faq.question"
            class="rounded-3xl border-2 transition-all duration-300"
            :class="openFaq === index
              ? 'bg-green-600 border-green-600 shadow-lg shadow-green-600/30'
              : 'bg-white border-green-600/20 hover:bg-green-600/5 hover:border-green-600'"
          >

            <button
              @click="toggleFaq(index)"
              class="w-full flex items-center justify-between gap-4 text-left pl-6 pr-3 py-3
                     font-eng text-sm font-bold transition-colors"
              :class="openFaq === index ? 'text-white' : 'text-green-700'"
            >
              <span>{{ faq.question }}</span>
              <span
                class="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-lg font-bold
                       transition-all duration-300"
                :class="openFaq === index
                  ? 'bg-white text-green-600 rotate-45'
                  : 'bg-green-600 text-white'"
              >
                +
              </span>
            </button>

            <!-- smooth open / close -->
            <div
              class="grid transition-all duration-300 ease-in-out"
              :class="openFaq === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
            >
              <div class="overflow-hidden">
                <p class="px-6 pb-5 pt-1 text-sm leading-6 text-white">
                  {{ faq.answer }}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>


    <!-- ================= CTA ================= -->
    <section class="max-w-5xl mx-auto px-6 pb-16">

      <div class="relative overflow-hidden rounded-3xl bg-green-600 p-8 md:p-12">

        <div class="blob-slow absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/20 blur-2xl"></div>
        <div class="blob absolute -left-16 -bottom-24 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>

        <div class="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

          <div class="max-w-lg">
            <h2 class="font-eng text-2xl md:text-3xl font-bold tracking-tight text-white">
              Our team is here for you.
            </h2>
            <p class="mt-3 text-sm md:text-base text-white">
              Can't find what you're looking for? Talk to us and we'll find the right solution.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row gap-3">
            <button class="rounded-full bg-white text-green-600 font-eng font-bold text-sm px-6 py-3 shadow-lg hover:scale-105 transition-transform">
              Live Chat
            </button>
            <button class="rounded-full border-2 border-white text-white font-eng font-bold text-sm px-6 py-3
                           hover:bg-white hover:text-green-600 transition">
              Contact Us
            </button>
          </div>

        </div>
      </div>

    </section>


    <!-- ================= FOOTER ================= -->
    <Footer />
  </div>
</template>


<script setup>
import Footer from '../footer/Footer.vue'
import { ref } from 'vue'


// ================= FAQ =================

const openFaq = ref(0)

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index
}


// ================= SUPPORT CATEGORIES =================
// icon = SVG path (24x24 outline icons)

const categories = [
  {
    icon: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z',
    title: 'Orders & Purchases',
    description:
      'Get help with placing orders, changing orders, and checking your purchase status.'
  },
  {
    icon: 'M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
    title: 'Shipping & Delivery',
    description:
      'Learn about delivery options, shipping times, and how to track your package.'
  },
  {
    icon: 'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
    title: 'Warranty',
    description:
      'Find information about product warranties, warranty claims, and coverage.'
  },
  {
    icon: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z',
    title: 'Payment',
    description:
      'Learn about available payment methods, payments, invoices, and refunds.'
  },
  {
    icon: 'M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25',
    title: 'Product Information',
    description:
      'Need help choosing a laptop, desktop, monitor, or computer component?'
  },
  {
    icon: 'M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z',
    title: 'Technical Support',
    description:
      'Get assistance with computer setup, troubleshooting, and technical problems.'
  }
]


// ================= FAQ DATA =================

const faqs = [
  {
    question: 'How can I track my order?',
    answer:
      'After your order has been shipped, you can use the tracking information provided in your order confirmation to check the delivery status.'
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We support several payment methods. Available payment options can be displayed during the checkout process.'
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Delivery time depends on your location, product availability, and selected shipping method.'
  },
  {
    question: 'Do your computers have a warranty?',
    answer:
      'Warranty coverage depends on the product and manufacturer. Please check the warranty information on the individual product page.'
  },
  {
    question: 'Can I return a product?',
    answer:
      'Return eligibility depends on the product condition and your store return policy. Contact our support team for assistance.'
  },
  {
    question: 'Can you help me choose a computer?',
    answer:
      'Yes. Our support team can help you choose a computer based on your budget and requirements such as gaming, office work, programming, or design.'
  }
]


// ================= CONTACT INFO =================

const contactInfo = [
  {
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z',
    label: 'Call us',
    value: '+855 12 345 678'
  },
  {
    icon: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
    label: 'Email us',
    value: 'support@microcomputer.com'
  },
  {
    icon: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    label: 'Support hours',
    value: 'Mon - Sat · 8AM - 6PM'
  }
]
</script>


<style scoped>
@keyframes blobMove {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(40px, 30px) scale(1.15); }
}

.blob      { animation: blobMove 9s ease-in-out infinite; }
.blob-slow { animation: blobMove 14s ease-in-out infinite reverse; }
</style>