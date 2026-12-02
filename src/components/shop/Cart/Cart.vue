<template>
    <div class="fixed inset-0 z-40 overflow-y-auto bg-white px-4 py-8 text-slate-900 md:px-10">

        <!-- Success screen -->
        <div v-if="confirmed" class="relative mx-auto mt-20 max-w-md overflow-hidden rounded-xl bg-white p-10 text-center shadow-lg ring-1 ring-slate-200">
            <div class="pop mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-600/30">
                <svg viewBox="0 0 24 24" class="h-10 w-10" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
            </div>
            <h2 class="mt-6 text-3xl font-extrabold">Order confirmed</h2>

            <div class="mt-6 grid grid-cols-2 gap-3">
                <div class="rounded-xl bg-slate-100 px-3 py-3">
                    <p class="text-sm text-slate-500">QTY</p>
                    <p class="text-lg font-bold">{{ confirmed.qty }} {{ confirmed.qty === 1 ? 'pc' : 'pcs' }}</p>
                </div>
                <div class="rounded-xl bg-slate-100 px-3 py-3">
                    <p class="text-sm text-slate-500">TOTAL</p>
                    <p class="text-lg font-bold text-green-700">{{ money(confirmed.total) }}$</p>
                </div>
            </div>

            <p v-if="confirmed.phone" class="mt-5 text-slate-500">
                We will contact you at
                <span class="font-bold text-slate-900">{{ confirmed.phone }}</span>
            </p>

            <button
                type="button"
                class="mt-6 h-12 w-full cursor-pointer rounded-lg bg-green-600 text-lg font-bold text-white transition hover:bg-green-700"
                @click="continueShopping"
            >Back to shop</button>

            <!-- Auto back countdown -->
            <p class="mt-4 text-sm text-slate-500">
                Going back to shop in <span class="font-bold text-green-700">{{ countdown }}</span>s
            </p>
            <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                    class="h-full rounded-full bg-green-600 transition-all duration-1000 ease-linear"
                    :style="{ width: (countdown / 5) * 100 + '%' }"
                ></div>
            </div>
        </div>

        <template v-else>
            <div class="mx-auto max-w-6xl">
                <!-- Header -->
                <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                        <span class="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2.5 text-lg font-bold text-white shadow">
                            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
                                <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM1 2v2h2l3.6 7.6-1.35 2.45A2 2 0 0 0 7 17h12v-2H7.42a.25.25 0 0 1-.22-.37L8.1 13h7.45a2 2 0 0 0 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1z" />
                            </svg>
                            Your cart
                        </span>
                        <span class="rounded-full bg-slate-100 px-3 py-1 text-lg font-bold text-green-800">{{ totalQty }}</span>
                    </div>

                    <div class="flex gap-3">
                        <button
                            type="button"
                            class="h-11 cursor-pointer rounded-lg border border-slate-300 bg-white px-5 text-lg font-medium text-slate-700 transition hover:bg-slate-50"
                            @click="continueShopping"
                        >← Continue shopping</button>

                        <button
                            type="button" :disabled="!lineCount"
                            class="h-11 cursor-pointer rounded-lg border border-slate-300 bg-white px-5 text-lg font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                            @click="confirmClear"
                        >Clear cart</button>
                    </div>
                </div>

                <!-- Empty -->
                <div v-if="!lineCount" class="rounded-xl bg-white p-16 text-center shadow-md ring-1 ring-slate-200">
                    <div class="mb-3 text-5xl">🛒</div>
                    <p class="text-2xl font-extrabold">Your cart is empty</p>
                    <p class="mt-1 text-slate-500">Add some products and they will show up here.</p>
                    <button
                        type="button"
                        class="mt-6 h-12 cursor-pointer rounded-lg bg-green-600 px-10 text-lg font-bold text-white transition hover:bg-green-700"
                        @click="continueShopping"
                    >Start shopping</button>
                </div>

                <!-- Content -->
                <div v-else class="grid items-start gap-6 lg:grid-cols-3">

                    <!-- Items -->
                    <div class="space-y-5 lg:col-span-2">
                        <div
                            v-for="item in list"
                            :key="idOf(item)"
                            class="rounded-xl bg-white p-5 shadow-md ring-1 ring-slate-200 transition hover:shadow-lg"
                        >
                            <div class="flex items-start justify-between gap-3">
                                <div class="min-w-0">
                                    <p class="text-sm font-medium uppercase tracking-wide text-green-800">Product</p>
                                    <p class="truncate text-2xl font-extrabold">{{ item.name }}</p>
                                </div>
                                <button
                                    type="button"
                                    class="h-10 shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 text-base font-medium text-red-600 transition hover:bg-red-50"
                                    @click="cancelItem(item)"
                                >Cancel</button>
                            </div>

                            <!-- Chips like CPU / RAM / SSD -->
                            <div class="mt-4 grid grid-cols-3 gap-3">
                                <div class="rounded-xl bg-slate-100 px-3 py-3 text-center">
                                    <p class="text-base text-slate-500">PRICE</p>
                                    <p class="text-lg font-bold">{{ money(item.price) }}$</p>
                                </div>

                                <div class="rounded-xl bg-slate-100 px-3 py-3 text-center">
                                    <p class="text-base text-slate-500">QTY</p>
                                    <div class="mt-0.5 flex items-center justify-center gap-2">
                                        <button
                                            type="button"
                                            class="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-green-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-green-600 hover:text-white"
                                            @click="decrease(argOf(item))"
                                        >−</button>
                                        <span class="w-7 text-lg font-bold">{{ item.qty }}</span>
                                        <button
                                            type="button"
                                            class="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-green-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-green-600 hover:text-white"
                                            @click="increase(argOf(item))"
                                        >+</button>
                                    </div>
                                </div>

                                <div class="rounded-xl bg-slate-100 px-3 py-3 text-center">
                                    <p class="text-base text-slate-500">TOTAL</p>
                                    <p class="text-lg font-bold text-green-700">{{ money(item.price * item.qty) }}$</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Summary (ticket style) -->
                    <div class="relative overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-200 lg:sticky lg:top-6">
                        <div class="p-5">
                            <p class="text-sm font-medium uppercase tracking-wide text-green-800">Order</p>
                            <p class="text-2xl font-extrabold">Summary</p>

                            <div class="mt-4 grid grid-cols-2 gap-3">
                                <div class="rounded-xl bg-slate-100 px-3 py-3 text-center">
                                    <p class="text-base text-slate-500">ITEMS</p>
                                    <p class="text-lg font-bold">{{ lineCount }}</p>
                                </div>
                                <div class="rounded-xl bg-slate-100 px-3 py-3 text-center">
                                    <p class="text-base text-slate-500">QTY</p>
                                    <p class="text-lg font-bold">{{ totalQty }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- dashed divider with side notches -->
                        <div class="relative">
                            <div class="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-slate-100 ring-1 ring-slate-200"></div>
                            <div class="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-slate-100 ring-1 ring-slate-200"></div>
                            <div class="mx-5 border-t-2 border-dashed border-slate-300"></div>
                        </div>

                        <div class="p-5">
                            <p class="text-slate-500">Total</p>
                            <p class="text-4xl font-extrabold text-green-700">{{ money(total) }}$</p>

                            <button
                                type="button"
                                class="mt-5 h-12 w-full cursor-pointer rounded-lg bg-green-600 text-lg font-bold text-white transition hover:bg-green-700"
                                @click="showConfirm = true"
                            >Confirm order</button>
                        </div>
                    </div>
                </div>
            </div>
        </template>

        <!-- Confirm modal -->
        <transition name="modal">
            <div
                v-if="showConfirm"
                class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
                @click.self="showConfirm = false"
            >
                <div class="modal-card modal-font w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
                    <p class="text-sm font-medium uppercase tracking-wide text-green-800">Check items</p>
                    <h3 class="text-2xl font-extrabold">Confirm your order?</h3>

                    <ul class="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
                        <li
                            v-for="item in list"
                            :key="idOf(item)"
                            class="flex justify-between gap-3 rounded-xl bg-slate-100 px-4 py-3"
                        >
                            <span class="truncate text-slate-700">{{ item.name }} × {{ item.qty }}</span>
                            <span class="font-bold">{{ money(item.price * item.qty) }}$</span>
                        </li>
                    </ul>

                    <div class="mt-4 flex items-end justify-between border-t-2 border-dashed border-slate-300 pt-4">
                        <span class="text-slate-500">Total ({{ totalQty }} pcs)</span>
                        <span class="text-3xl font-extrabold text-green-700">{{ money(total) }}$</span>
                    </div>

                    <!-- Contact phone -->
                    <!-- <div class="mt-5 rounded-2xl border border-green-200 bg-green-50 p-4">
                        <div class="flex items-start gap-3">
                            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-md shadow-green-600/30">
                                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
                                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
                                </svg>
                            </span>
                            <div>
                                <label for="contact-phone" class="block text-lg font-bold leading-tight text-slate-900">Contact phone</label>
                                <p class="mt-0.5 text-sm leading-snug text-slate-500">
                                    Enter your phone number so I can contact you to verify your purchase.
                                </p>
                            </div>
                        </div>

                        <input
                            id="contact-phone"
                            v-model="phone"
                            type="tel"
                            inputmode="tel"
                            autocomplete="tel"
                            placeholder="012 345 678"
                            class="phone-input mt-3 h-12 w-full rounded-xl border-2 bg-white px-4 text-xl font-semibold tracking-wider text-slate-900 transition placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-300"
                            :class="phoneError ? 'border-red-400 focus:shadow-[0_0_0_4px_rgba(248,113,113,0.2)]' : 'border-green-200 focus:border-green-600 focus:shadow-[0_0_0_4px_rgba(22,163,74,0.15)]'"
                            @input="cleanPhone"
                            @keyup.enter="placeOrder"
                        />
                        <p v-if="phoneError" class="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600">
                            <span class="flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">!</span>
                            {{ phoneError }}
                        </p>
                    </div> -->

                    <div class="mt-6 flex gap-3">
                        <button
                            type="button"
                            class="h-12 flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white text-lg font-medium text-slate-700 transition hover:bg-slate-50"
                            @click="showConfirm = false"
                        >Back</button>
                        <button
                            type="button" :disabled="submitting"
                            class="h-12 flex-2 cursor-pointer rounded-lg bg-green-600 text-lg font-bold text-white transition hover:bg-green-700 disabled:opacity-60"
                            @click="placeOrder"
                        >{{ submitting ? 'Saving...' : 'Yes, confirm' }}</button>
                    </div>
                </div>
            </div>
        </transition>
    </div>
</template>

<script>
import { ref, computed, unref, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { useCart } from "../UseCart.js";

export default {
    setup() {
        const router = useRouter();
        const { items, increase, decrease, remove, clear, total } = useCart();

        const showConfirm = ref(false);
        const phone = ref("");
        const phoneError = ref("");
        const submitting = ref(false);
        const confirmed = ref(null); // { qty, total } after a successful order

        // works whether `items` is a ref or a plain reactive array
        const list = computed(() => unref(items) || []);
        const lineCount = computed(() => list.value.length);
        const totalQty = computed(() =>
            list.value.reduce((sum, i) => sum + Number(i.qty || 0), 0)
        );

        // CHANGE if your item uses another id field
        const idOf = (item) => item._id ?? item.id;
        // CHANGE if increase/decrease/remove in useCart expect the whole item instead of an id
        const argOf = (item) => idOf(item);

        const money = (n) =>
            Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        // Countdown after the order is confirmed, then go back to the shop automatically
        const COUNTDOWN_START = 5;
        const countdown = ref(COUNTDOWN_START);
        let timer = null;

        const stopCountdown = () => {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        };

        // CHANGE "/shop" to the route of your shop page
        const continueShopping = () => {
            stopCountdown();
            router.push("/shop");
        };

        const startCountdown = () => {
            stopCountdown();
            countdown.value = COUNTDOWN_START;
            timer = setInterval(() => {
                countdown.value -= 1;
                if (countdown.value <= 0) continueShopping();
            }, 1000);
        };

        onBeforeUnmount(stopCountdown);

        const cancelItem = (item) => {
            if (confirm(`Cancel "${item.name}" from the cart?`)) remove(argOf(item));
        };

        const confirmClear = () => {
            if (confirm("Remove all items from the cart?")) clear();
        };

        // keep only digits, + - ( ) and spaces while typing
        const cleanPhone = () => {
            phone.value = phone.value.replace(/[^\d+\-()\s]/g, "");
            if (phoneError.value) phoneError.value = "";
        };

        const validPhone = () => {
            const digits = phone.value.replace(/\D/g, "");
            if (!digits) {
                phoneError.value = "Please enter your phone number so we can contact you.";
                return false;
            }
            if (digits.length < 8 || digits.length > 15) {
                phoneError.value = "Please enter a valid phone number (8 to 15 digits).";
                return false;
            }
            phoneError.value = "";
            return true;
        };

        const placeOrder = async () => {
            // if (!validPhone()) return;
            // submitting.value = true;
            try {
                // TODO: save the order to your backend here, for example:
                // await axios.post("/api/orders", { items: list.value, total: unref(total), phone: phone.value.trim() });

                confirmed.value = { qty: totalQty.value, total: unref(total), phone: phone.value.trim() };
                clear();
                showConfirm.value = false;
                startCountdown();
            } catch (e) {
                alert("Could not confirm the order. Please try again.");
            } finally {
                submitting.value = false;
            }
        };

        return {
            list, lineCount, totalQty, total,
            increase, decrease,
            showConfirm, submitting, confirmed, countdown,
            phone, phoneError, cleanPhone,
            idOf, argOf, money,
            continueShopping, cancelItem, confirmClear, placeOrder,
        };
    },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap");

/* New font for the confirm popup */
.modal-font {
    font-family: "Poppins", ui-sans-serif, system-ui, "Segoe UI", sans-serif;
}

/* remove the default blue browser outline on the phone input */
.phone-input,
.phone-input:focus,
.phone-input:focus-visible {
    outline: none !important;
}

.pop {
    animation: pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@keyframes pop {
    0% { transform: scale(0); }
    100% { transform: scale(1); }
}
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.2s ease;
}
.modal-enter-active .modal-card,
.modal-leave-active .modal-card {
    transition: transform 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}
.modal-enter-from .modal-card,
.modal-leave-to .modal-card {
    transform: translateY(16px) scale(0.97);
}
</style>