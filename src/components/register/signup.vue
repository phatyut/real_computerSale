<template>
  <div class="fixed inset-0 z-20 overflow-y-auto bg-slate-50">

    <div class="relative flex min-h-full flex-col items-center justify-center px-4 py-10">

      <!-- Brand -->
      
      <!-- Card -->
      <div class="w-full max-w-[40%] rounded-lg bg-white p-6 shadow-2xl shadow-black/20 sm:p-10">
        <div class="mb-6 flex items-center gap-3 text-white">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 backdrop-blur">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-bold leading-tight text-red-600">Micro Computer</h1>
            <p class="text-xs text-green-100">Computer Store</p>
          </div>
        </div>

        <!-- Stepper -->
        <div class="mb-8 flex items-start">
          <template v-for="(label, i) in ['Account', 'Verify', 'Password']" :key="label">
            <div class="flex flex-col items-center">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all duration-300"
                :class="
                  step > i + 1
                    ? 'bg-green-700 text-white'
                    : step === i + 1
                      ? 'bg-green-700 text-white ring-4 ring-green-700/20'
                      : 'bg-slate-100 text-slate-400'
                "
              >
                {{ step > i + 1 ? '✓' : i + 1 }}
              </span>
              <span
                class="mt-1.5 text-xs font-semibold"
                :class="step >= i + 1 ? 'text-green-700' : 'text-slate-400'"
              >{{ label }}</span>
            </div>
            <div
              v-if="i < 2"
              class="mx-2 mt-4.5 h-0.5 flex-1 rounded-full transition-colors duration-300"
              :class="step > i + 1 ? 'bg-green-700' : 'bg-slate-200'"
            ></div>
          </template>
        </div>

        <Transition
          mode="out-in"
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-x-6"
          leave-active-class="transition duration-150 ease-in"
          leave-to-class="opacity-0 -translate-x-6"
        >

          <!-- ============ STEP 1: ACCOUNT ============ -->
          <form v-if="step === 1" key="s1" @submit.prevent="verifyEmail" class="space-y-5">
            <div class="flex justify-between  relative h-full items-end">
              <div>
                <h2 class="text-3xl font-bold text-slate-900">Create your account</h2>
                <p class="mt-1 text-slate-500">Start with your username and email.</p>
              </div>
              <!-- <div class="flex h-full relative justify-center items-center gap-2 p-2 rounded-lg ">
                <label for="" class="font-bold">Cabodia</label>
                <input type="radio" v-model="selected" class="accent-red-600">

              </div> -->

            </div>

            <div>
              <label for="username" class="mb-2 block text-sm font-semibold text-slate-700">Username</label>
              <input
                id="username"
                v-model="form.userName"
                type="text"
                placeholder="Enter your username"
                required
                class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition
                       placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
              />
            </div>
            <div>
              <label for="username" class="mb-2 block text-sm font-semibold text-slate-700">Phone Number</label>
              <input
                id="username"
                v-model="form.phoneNumber"
                
                type="Number"
                placeholder="Enter your username"
                required
                class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition
                       placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
              />
            </div>

            <div>
              <label for="email" class="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="example@email.com"
                required
                class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition
                       placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
              />
              <p class="mt-2 text-xs text-slate-500">We will verify this email before you set a password.</p>
            </div>

            <div v-if="errorMessage" class="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              :disabled="verifyingEmail"
              class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 text-base font-semibold text-white
                     shadow-lg shadow-green-700/25 transition hover:bg-green-800 disabled:opacity-70"
            >
              <svg v-if="verifyingEmail" class="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" class="opacity-25" />
                <path d="M4 12a8 8 0 0 1 8-8" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              </svg>
              {{ verifyingEmail ? 'Verifying...' : 'Verify email' }}
            </button>

            <p class="text-center text-sm text-slate-500">
              Already have an account?
              <router-link to="/login" class="font-semibold text-green-700 hover:text-green-800">Sign in</router-link>
            </p>
          </form>

          
          <!-- ============ STEP 2: ENTER CODE ============ -->
          <form v-else-if="step === 2" key="s2" @submit.prevent="verifyCode" class="space-y-5">
            <div class="text-center">
              <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">✉️</div>
              <h2 class="text-3xl font-bold text-slate-900">Check your email</h2>
              <p class="mt-2 text-slate-500">
                We sent a 6-digit code to<br />
                <span class="font-semibold text-slate-800">{{ form.email }}</span>
              </p>
            </div>

            <input
              v-model="code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="000000"
              required
              class="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 text-center text-2xl font-bold tracking-[0.5em] outline-none transition
                    placeholder:text-slate-300 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
              @input="code = code.replace(/\D/g, '')"
            />

            <div v-if="errorMessage" class="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              :disabled="checkingCode || code.length !== 6"
              class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 text-base font-semibold text-white
                    shadow-lg shadow-green-700/25 transition hover:bg-green-800 disabled:opacity-60"
            >
              {{ checkingCode ? 'Checking...' : 'Verify code' }}
            </button>

            <div class="flex items-center justify-between text-sm">
              <button type="button" @click="changeEmail" class="font-semibold text-slate-500 hover:text-green-700">
                Use a different email
              </button>
              <button
                type="button"
                @click="resendCode"
                :disabled="resendTimer > 0"
                class="font-semibold text-green-700 hover:text-green-800 disabled:text-slate-400"
              >
                {{ resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend code' }}
              </button>
            </div>
          </form>

          <!-- ============ STEP 3: PASSWORD ============ -->
          <form v-else key="s3" @submit.prevent="handleSignup" class="space-y-5">
            <div>
              <h2 class="text-3xl font-bold text-slate-900">Set your password</h2>
              <p class="mt-1 text-slate-500">Choose a strong password for your account.</p>
            </div>

            <!-- verified email badge -->
            <div class="flex items-center justify-between rounded-xl bg-green-50 px-4 py-3 text-sm">
              <span class="truncate font-semibold text-green-800">✓ {{ form.email }}</span>
              <button type="button" @click="changeEmail" class="ml-3 shrink-0 font-semibold text-green-700 hover:underline">
                Change
              </button>
            </div>

            <!-- Password -->
            <div>
              <label for="password" class="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <div class="relative">
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="At least 6 characters"
                  required
                  minlength="6"
                  class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-4 pr-16 text-base outline-none transition
                         placeholder:text-slate-400 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-green-700"
                >
                  {{ showPassword ? 'Hide' : 'Show' }}
                </button>
              </div>

              <div v-if="form.password" class="mt-3">
                <div class="flex gap-1.5">
                  <div
                    v-for="n in 4"
                    :key="n"
                    class="h-1.5 flex-1 rounded-full transition-colors"
                    :class="n <= strength.score ? strength.color : 'bg-slate-200'"
                  ></div>
                </div>
                <p class="mt-1.5 text-xs text-slate-500">
                  Strength: <span class="font-semibold text-green-700">{{ strength.label }}</span>
                </p>
              </div>
            </div>

            <!-- Confirm -->
            <div>
              <label for="confirmPassword" class="mb-2 block text-sm font-semibold text-slate-700">Confirm password</label>
              <div class="relative">
                <input
                  id="confirmPassword"
                  v-model="form.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Confirm password"
                  required
                  class="h-12 w-full rounded-xl border pl-4 pr-16 text-base outline-none transition placeholder:text-slate-400"
                  :class="
                    passwordsMismatch
                      ? 'border-red-300 bg-red-50 focus:ring-4 focus:ring-red-500/10'
                      : 'border-slate-200 bg-slate-50 focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/10'
                  "
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-green-700"
                >
                  {{ showConfirmPassword ? 'Hide' : 'Show' }}
                </button>
              </div>
              <p v-if="passwordsMismatch" class="mt-1.5 text-xs text-red-500">Passwords do not match.</p>
            </div>

            <!-- Terms -->
            <label for="terms" class="flex cursor-pointer items-start gap-3">
              <input
                id="terms"
                v-model="form.terms"
                type="checkbox"
                required
                class="mt-0.5 h-5 w-5 rounded border-slate-300 accent-green-700"
              />
              <span class="text-sm leading-5 text-slate-600">
                I agree to the
                <span class="font-semibold text-green-700">Terms & Conditions</span>
                and
                <span class="font-semibold text-green-700">Privacy Policy</span>.
              </span>
            </label>

            <div v-if="errorMessage" class="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
              {{ errorMessage }}
            </div>

            <button
              type="submit"
              class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 text-base font-semibold text-white
                     shadow-lg shadow-green-700/25 transition hover:bg-green-800"
            >
              Create Account
            </button>
          </form>

        </Transition>
      </div>

      <p class="mt-6 text-xs text-green-100">© 2026 Micro Computer. All rights reserved.</p>
    </div>
  </div>
</template>


<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import axios from 'axios'

const step = ref(1)
const selected =ref(false);

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const emailVerified = ref(false)
const verifyingEmail = ref(false)
const checkingCode = ref(false)

const code = ref('')
const resendTimer = ref(0)
let timer = null

const errorMessage = ref('')

const form = ref({
  userName: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false
})

/* ================= COMPUTED ================= */
// passwordsMismatch and strength: keep your existing code

/* ================= TIMER ================= */

const startTimer = () => {
  resendTimer.value = 60
  clearInterval(timer)
  timer = setInterval(() => {
    resendTimer.value--
    if (resendTimer.value <= 0) clearInterval(timer)
  }, 1000)
}

onBeforeUnmount(() => clearInterval(timer))

/* ================= SEND CODE ================= */

const verifyEmail = async () => {
  errorMessage.value = ''

  if (!form.value.email) {
    errorMessage.value = 'Please enter your email address first.'
    return
  }

  verifyingEmail.value = true
  try {
    await axios.post('/api/verification/send-code', { email: form.value.email })
    code.value = ''
    step.value = 2
    startTimer()
  } catch (err) {
    errorMessage.value = err.response?.data?.error || 'Failed to send code.'
  } finally {
    verifyingEmail.value = false
  }
}

const resendCode = async () => {
  errorMessage.value = ''
  try {
    await axios.post('/api/verification/send-code', { email: form.value.email })
    code.value = ''
    startTimer()
  } catch (err) {
    errorMessage.value = err.response?.data?.error || 'Failed to resend code.'
  }
}

/* ================= CHECK CODE ================= */

const verifyCode = async () => {
  errorMessage.value = ''
  checkingCode.value = true
  try {
    await axios.post('/api/auth/verify-code', {
      email: form.value.email,
      code: code.value
    })
    emailVerified.value = true
    step.value = 3          // go to password step
  } catch (err) {
    errorMessage.value = err.response?.data?.error || 'Invalid code.'
  } finally {
    checkingCode.value = false
  }
}

const changeEmail = () => {
  emailVerified.value = false
  code.value = ''
  errorMessage.value = ''
  step.value = 1
}

/* ================= SIGNUP ================= */
// keep your handleSignup, but post to your signup API:
// await axios.post('/api/auth/signup', { userName, email, password })
</script>