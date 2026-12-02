<template>
  <div class="min-h-screen bg-white text-black">

    <!-- ================= HERO ================= -->
    <section class="relative overflow-hidden bg-gradient-to-b from-green-100/70 to-white">

      <!-- animated blobs -->
      <div class="blob absolute -top-24 -left-24 w-96 h-96 rounded-full bg-green-300/40 blur-3xl"></div>
      <div class="blob-slow absolute -bottom-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-green-200/60 blur-3xl"></div>

      <div class="relative max-w-4xl mx-auto px-6 pt-16 pb-32 text-center">

        <span class="inline-flex items-center gap-2 rounded-full bg-green-600 text-white font-eng font-bold text-sm px-4 py-2 shadow-lg shadow-green-600/30">
          <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          Contact Us
        </span>

        <h1 class="mt-5 font-eng text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight">
          We'd love to
          <span class="text-green-600">hear from you</span>
        </h1>

        <p class="mt-3 text-base text-black">
          Questions, orders or product advice? Our team is ready to help.
        </p>

      </div>
    </section>


    <!-- ================= INFO CARDS (overlap hero) ================= -->
    <section class="relative -mt-20 max-w-6xl mx-auto px-6">

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div
          v-for="item in infoCards"
          :key="item.label"
          class="group bg-white border-2 border-green-600/20 rounded-3xl p-6 shadow-xl shadow-green-600/10
                 hover:bg-green-600 hover:border-green-600 hover:-translate-y-1
                 transition-all duration-300"
        >

          <div
            class="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center
                   group-hover:bg-white group-hover:text-green-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-5">
              <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
            </svg>
          </div>

          <p class="mt-4 font-eng text-[11px] font-bold uppercase tracking-wider text-green-700 group-hover:text-white transition-colors">
            {{ item.label }}
          </p>

          <h3 class="mt-1 text-sm font-bold text-black group-hover:text-white break-words transition-colors">
            {{ item.value }}
          </h3>

          <p class="mt-1.5 text-xs text-black group-hover:text-white transition-colors">
            {{ item.note }}
          </p>

        </div>

      </div>

    </section>


    <!-- ================= FORM + INFORMATION ================= -->
    <section class="max-w-6xl mx-auto px-6 py-16">

      <div class="grid grid-cols-1 lg:grid-cols-[1fr_0.75fr] gap-8">

        <!-- ================= FORM ================= -->
        <div class="bg-white rounded-3xl border-2 border-green-600/20 shadow-xl shadow-green-600/10 p-6 md:p-8">

          <div class="mb-8">
            <span class="inline-block rounded-full bg-green-600/10 text-green-700 font-eng font-bold uppercase tracking-widest text-xs px-3 py-1">
              Send us a message
            </span>

            <h2 class="mt-3 font-eng text-2xl md:text-3xl font-bold tracking-tight text-black">
              How can we help?
            </h2>

            <p class="mt-2 text-sm text-black">
              Fill out the form and our team will contact you as soon as possible.
            </p>
          </div>


          <form @submit.prevent="submitForm" class="space-y-5">

            <!-- Name + Email -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label class="block font-eng text-sm font-bold text-green-700 mb-2">
                  Full name
                </label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="Enter your name"
                  class="field"
                />
              </div>

              <div>
                <label class="block font-eng text-sm font-bold text-green-700 mb-2">
                  Email address
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="example@email.com"
                  class="field"
                />
              </div>

            </div>


            <!-- Phone -->
            <div>
              <label class="block font-eng text-sm font-bold text-green-700 mb-2">
                Phone number
              </label>
              <input
                v-model="form.phone"
                type="tel"
                placeholder="+855 XX XXX XXX"
                class="field"
              />
            </div>


            <!-- Department -->
            <div>
              <label class="block font-eng text-sm font-bold text-green-700 mb-2">
                What do you need help with?
              </label>
              <select v-model="form.department" class="field bg-white">
                <option value="">Select a department</option>
                <option
                  v-for="dept in departments"
                  :key="dept.value"
                  :value="dept.value"
                >
                  {{ dept.label }}
                </option>
              </select>
            </div>


            <!-- Subject -->
            <div>
              <label class="block font-eng text-sm font-bold text-green-700 mb-2">
                Subject
              </label>
              <input
                v-model="form.subject"
                type="text"
                placeholder="What is your question about?"
                class="field"
              />
            </div>


            <!-- Message -->
            <div>

              <div class="flex justify-between items-center mb-2">
                <label class="font-eng text-sm font-bold text-green-700">
                  Message
                </label>
                <span class="rounded-full bg-green-600/10 text-green-700 text-xs font-semibold px-2.5 py-0.5">
                  {{ form.message.length }}/500
                </span>
              </div>

              <textarea
                v-model="form.message"
                maxlength="500"
                rows="6"
                placeholder="Tell us how we can help..."
                class="field resize-none"
              ></textarea>

            </div>


            <!-- Submit -->
            <button
              type="submit"
              class="w-full inline-flex items-center justify-center gap-2 rounded-full bg-green-600 text-white
                     font-eng font-bold text-sm py-3.5 shadow-lg shadow-green-600/30
                     hover:bg-green-700 hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
              </svg>
            </button>

          </form>

        </div>


        <!-- ================= RIGHT SIDE ================= -->
        <div class="space-y-5">

          <!-- Store Card -->
          <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 to-green-500 p-7 shadow-xl shadow-green-600/30">

            <div class="blob-slow absolute -right-16 -top-16 w-60 h-60 rounded-full bg-white/20 blur-2xl"></div>
            <div class="blob absolute -left-12 -bottom-20 w-48 h-48 rounded-full bg-white/10 blur-2xl"></div>

            <div class="relative">

              <div class="w-12 h-12 rounded-full bg-white text-green-600 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="icons.pin" />
                </svg>
              </div>

              <h3 class="mt-5 font-eng text-xl font-bold text-white">
                Visit our store
              </h3>

              <p class="mt-2 text-sm leading-6 text-white">
                Come visit Micro Computer and explore our latest laptops, desktops,
                monitors, components, and accessories.
              </p>

              <div class="mt-6 space-y-3">

                <div
                  v-for="detail in storeDetails"
                  :key="detail.text"
                  class="flex items-center gap-3 rounded-full bg-white/15 pl-2 pr-5 py-2"
                >
                  <span class="w-8 h-8 shrink-0 rounded-full bg-white text-green-600 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                      <path stroke-linecap="round" stroke-linejoin="round" :d="detail.icon" />
                    </svg>
                  </span>
                  <span class="text-sm text-white">{{ detail.text }}</span>
                </div>

              </div>

              <button
                class="mt-7 inline-flex items-center gap-2 rounded-full bg-white text-green-600 font-eng font-bold text-sm
                       px-6 py-3 shadow-lg hover:scale-105 transition-transform"
              >
                Get Directions
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                </svg>
              </button>

            </div>
          </div>


          <!-- Social Card -->
          <div class="bg-white rounded-3xl border-2 border-green-600/20 shadow-xl shadow-green-600/10 p-7">

            <h3 class="font-eng text-xl font-bold text-black">
              Connect with us
            </h3>

            <p class="mt-2 text-sm text-black">
              Follow Micro Computer for new products, promotions, and announcements.
            </p>

            <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">

              <button
                v-for="social in socials"
                :key="social.name"
                class="group flex items-center gap-3 rounded-full border-2 border-green-600/20 pl-2 pr-5 py-2
                       hover:bg-green-600 hover:border-green-600 transition-all duration-300"
              >
                <span
                  class="w-9 h-9 shrink-0 rounded-full bg-green-600 text-white flex items-center justify-center
                         font-eng font-bold text-sm group-hover:bg-white group-hover:text-green-600 transition-colors"
                >
                  {{ social.name.charAt(0) }}
                </span>
                <span class="font-eng text-sm font-bold text-green-700 group-hover:text-white transition-colors">
                  {{ social.name }}
                </span>
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>


    <!-- ================= FOOTER ================= -->
    <Footer />
  </div>
</template>


<script setup>
import Footer from "../../components/footer/Footer.vue"

import { ref } from 'vue'


// =================================================
// ICONS (24x24 outline SVG paths)
// =================================================

const icons = {
  phone:
    'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z',
  mail:
    'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
  pin:
    'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
  clock:
    'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'
}


// =================================================
// INFO CARDS
// =================================================

const infoCards = [
  {
    icon: icons.phone,
    label: 'Call us',
    value: '+855 12 345 678',
    note: 'Mon - Sat, 8:00 AM - 6:00 PM'
  },
  {
    icon: icons.mail,
    label: 'Email us',
    value: 'support@microcomputer.com',
    note: 'We reply within 24 hours.'
  },
  {
    icon: icons.pin,
    label: 'Visit our store',
    value: 'Phnom Penh',
    note: 'Cambodia'
  },
  {
    icon: icons.clock,
    label: 'Opening hours',
    value: '8:00 AM - 6:00 PM',
    note: 'Monday - Saturday'
  }
]


// =================================================
// STORE DETAILS
// =================================================

const storeDetails = [
  { icon: icons.pin,   text: 'Phnom Penh, Cambodia' },
  { icon: icons.clock, text: 'Mon - Sat · 8:00 AM - 6:00 PM' },
  { icon: icons.phone, text: '+855 12 345 678' }
]


// =================================================
// DEPARTMENTS
// =================================================

const departments = [
  { value: 'sales',     label: 'Sales & Product Advice' },
  { value: 'order',     label: 'Orders & Delivery' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'warranty',  label: 'Warranty' },
  { value: 'other',     label: 'Other' }
]


// =================================================
// SOCIALS
// =================================================

const socials = [
  { name: 'Facebook' },
  { name: 'Instagram' },
  { name: 'Telegram' },
  { name: 'Messenger' }
]


// =================================================
// FORM DATA
// =================================================

const form = ref({
  name: '',
  email: '',
  phone: '',
  department: '',
  subject: '',
  message: ''
})


// =================================================
// SUBMIT FORM
// =================================================

const submitForm = () => {

  console.log('Contact Form:', form.value)

  alert(
    'Thank you! Your message has been received.'
  )

  // Reset form

  form.value = {
    name: '',
    email: '',
    phone: '',
    department: '',
    subject: '',
    message: ''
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

/* shared style for inputs, select and textarea */
.field {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: black;
  background: white;
  border: 2px solid rgb(22 163 74 / 0.2);
  border-radius: 1rem;
  outline: none;
  transition: all 0.2s;
}
.field::placeholder {
  color: rgb(0 0 0 / 0.4);
}
.field:focus {
  border-color: rgb(22 163 74);
  box-shadow: 0 0 0 4px rgb(22 163 74 / 0.12);
}
</style>