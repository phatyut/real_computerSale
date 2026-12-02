<template>
  <div class="fixed top-0 w-screen h-screen z-50 bg-white flex items-center justify-center p-4">
    <div class="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-5">

      <!-- Brand panel -->
      <div class="hidden md:flex md:col-span-2 flex-col justify-between bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white p-10">
        <div>
          <div class="flex items-center gap-2">
            <div class="h-9 w-9 rounded-lg bg-white text-green-700 flex items-center justify-center font-bold"><img src="../../../public//img/microcomputer.png" alt=""></div>
            <span class="text-lg font-semibold tracking-wide">MICRO Computer</span>
          </div>
          <h2 class="mt-12 text-3xl font-bold leading-tight">Join us today</h2>
          <p class="mt-3 text-sm text-green-100 leading-relaxed">
            Create your account to get updates, manage your orders, and enjoy a faster checkout.
          </p>
        </div>

        <ul class="space-y-3 text-sm text-green-50">
          <li class="flex items-center gap-2">
            <svg class="h-5 w-5 text-green-300" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clip-rule="evenodd"/></svg>
            Fast and free registration
          </li>
          <li class="flex items-center gap-2">
            <svg class="h-5 w-5 text-green-300" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clip-rule="evenodd"/></svg>
            Your information is kept private
          </li>
          <li class="flex items-center gap-2">
            <svg class="h-5 w-5 text-green-300" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clip-rule="evenodd"/></svg>
            Dedicated customer support
          </li>
        </ul>
      </div>

      <!-- Form panel -->
      <div class="md:col-span-3 p-8 sm:p-10">
        <h1 class="text-2xl font-bold text-slate-900">Create account</h1>
        <p class="text-sm text-slate-500 mt-1">Please enter your details to register.</p>

        <form @submit.prevent="submit" class="mt-8 space-y-5" novalidate>
          <!-- Name -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Full name</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-green-600">
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/></svg>
              </span>
              <input
                v-model="form.name"
                type="text"
                placeholder="John Doe"
                :class="inputClass(errors.name)"
              />
            </div>
            <p v-if="errors.name" class="text-xs text-red-600 mt-1">{{ errors.name }}</p>
          </div>

          <!-- Tel -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Phone number</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-green-600">
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.2a1 1 0 01.95.68l1.1 3.3a1 1 0 01-.5 1.2l-1.5.75a11 11 0 005.1 5.1l.75-1.5a1 1 0 011.2-.5l3.3 1.1a1 1 0 01.68.95V17a1 1 0 01-1 1h-1C7.7 18 2 12.3 2 5V3z"/></svg>
              </span>
              <input
                v-model="form.tel"
                type="tel"
                placeholder="012 345 678"
                :class="inputClass(errors.tel)"
              />
            </div>
            <p v-if="errors.tel" class="text-xs text-red-600 mt-1">{{ errors.tel }}</p>
          </div>

          <!-- Gmail -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Gmail</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-green-600">
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.5 5.5A1.5 1.5 0 014 4h12a1.5 1.5 0 011.5 1.5v.3L10 10.6 2.5 5.8v-.3z"/><path d="M2.5 7.6V14.5A1.5 1.5 0 004 16h12a1.5 1.5 0 001.5-1.5V7.6l-7.1 4.5a.75.75 0 01-.8 0L2.5 7.6z"/></svg>
              </span>
              <input
                v-model="form.gmail"
                type="email"
                placeholder="example@gmail.com"
                :class="inputClass(errors.gmail)"
              />
            </div>
            <p v-if="errors.gmail" class="text-xs text-red-600 mt-1">{{ errors.gmail }}</p>
          </div>

          <!-- Address -->
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1.5">Address</label>
            <div class="relative">
              <span class="absolute top-3 left-0 flex items-start pl-3 text-green-600">
                <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18s6-5.1 6-9.5a6 6 0 10-12 0C4 12.9 10 18 10 18zm0-7a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" clip-rule="evenodd"/></svg>
              </span>
              <textarea
                v-model="form.address"
                rows="3"
                placeholder="Street, city, province"
                :class="inputClass(errors.address)"
              ></textarea>
            </div>
            <p v-if="errors.address" class="text-xs text-red-600 mt-1">{{ errors.address }}</p>
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg shadow-sm transition"
          >
            <svg v-if="loading" class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25"/>
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="4" stroke-linecap="round" class="opacity-75"/>
            </svg>
            {{ loading ? 'Registering...' : 'Register' }}
          </button>

          <div v-if="success" class="rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm text-center py-2.5">
            {{ success }}
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router';

export default {
  name: 'Register',
  setup() {
    const form = reactive({ name: '', tel: '', address: '', gmail: '' })
    const errors = reactive({ name: '', tel: '', address: '', gmail: '' })
    const loading = ref(false)
    const success = ref('')
    const router = useRouter()
    const inputClass = (err) =>
      [
        'w-full rounded-lg border bg-white pl-10 pr-3 py-2.5 text-sm text-slate-900 placeholder-slate-400',
        'focus:outline-none focus:ring-2 transition',
        err
          ? 'border-red-400 focus:ring-red-200'
          : 'border-slate-300 focus:border-green-500 focus:ring-green-200',
      ].join(' ')

    

    const submit = () => {
        router.replace("/cart")
     
    }

    return { form, errors, loading, success, submit, inputClass,router }
  },
}
</script>