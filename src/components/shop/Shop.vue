<template>
<div class="relative w-full h-auto flex flex-wrap gap-2">
    <div class="fixed top-0 z-50 left-0">{{ scrollY }}</div>
    <SlideReviewShop/>
    <div class="flex w-full gap-0 ">

        <!-- ================= SIDEBAR ================= -->
        <div class="group w-[20%] h-full  px-2 z-40 "
             v-if="shop.shopmenu">
            <div class=""
                :class="scrollY >=172?'fixed top-15 h-20 transition-all duration-300 w-[15.7%]':'top-15 sticky '">

                <div class="rounded-md flex flex-col gap-3 transition-all duration-200"
                      :class="scrollY >=180 ?
                                            ' relative scrollbar-thin scrollbar-thumb-green-700 scrollbar-track-green-100 overflow-y-scroll h-167.5  '
                                            :
                                            'relative scrollbar-thin scrollbar-thumb-green-700 scrollbar-track-green-100 overflow-y-scroll h-125'">
                    <div class="bg-slate-50 p-3 rounded-md border border-slate-100">
                        <div class="flex items-center gap-3">
                            <div>
                                <font-awesome-icon icon="fa-solid fa-layer-group" />
                            </div>
                            <div class="font-bold">Categories</div>
                        </div>
                        <div class="pt-4  flex flex-col gap-1.5 *:font-bold text-gray-500 *:hover:cursor-pointer ">
                            <!-- clicking a category sets shop.category, and filteredWebs reads it -->
                            <SelectCategory
                                :counts="categoryCounts"
                                @change="onCategoryChange"
                            />
                        </div>
                    </div>

                    <!-- price range -->
                    <div class="flex flex-col gap-6 bg-slate-50 border border-slate-100 rounded-md p-3">
                        <div class="flex items-center gap-3">
                            <div>
                                <font-awesome-icon icon="fa-solid fa-layer-group" />
                            </div>
                            <div class="font-bold">Price range</div>
                        </div>
                        <div class="flex w-full gap-2 items-center ">
                            <p class="text-[14px] text-green-700 p-2 font-bold">$0</p>
                            <input
                                type="range" min="0" :max="maxPrice" step="1"
                                v-model.number="setRangePrice"
                                class="w-full h-0.5 accent-emerald-700"
                            >
                            <p class="text-[14px] text-green-700 p-2 font-bold">${{ Number(setRangePrice) }}</p>
                        </div>
                       
                    </div>

                    <div class="bg-slate-50 flex flex-col gap-3.5 rounded-md border border-slate-100 p-3">
                        <div class="flex items-center gap-3">
                            <div>
                                <font-awesome-icon icon="fa-brands fa-rebel" />
                            </div>
                            <div class="font-bold">Brand</div>
                        </div>
                        <!-- CHANGED: brand filter connected to the shop page -->
                        <div class="flex flex-col w-full gap-2">
                            <SelectBrands
                                :counts="brandCounts"
                                @change="onBrandChange"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= PRODUCTS ================= -->
        <div class="flex flex-col gap-3 w-full" :class="shop.shopmenu ?'flex flex-col gap-3 w-full':'flex justify-start  items-center'">

            <!-- ======== STICKY TOOLBAR (BtnShop + search) ======== -->
           <div :class="shop.shopmenu ? 'w-full px-2 py-2 ' : 'w-[85%] px-0 py-2'"
                class="sticky top-15 z-30 flex items-center justify-between gap-4 rounded-lg  transition-all duration-300">
                <BtnShop/>

                <!-- live result count -->
               <div :class="scrollY >= 180 ? 'hidden' : 'block'">
                    <div class="inline-flex items-center gap-3 rounded-full border border-white/30 bg-green-600
                               pl-2 pr-5 py-1.5 transition-colors duration-300 hover:bg-green-700">
                        <span class="flex h-8 w-8 items-center justify-center rounded-full bg-white text-green-700">
                            <font-awesome-icon icon="fa-solid fa-box-open" class="text-[14px]" />
                        </span>
                        <span class="text-[12px] font-bold uppercase tracking-widest text-white">
                            Products
                        </span>
                        <span class="min-w-10 rounded-full bg-white px-3 py-0.5 text-center text-[13px] font-extrabold text-green-700">
                            {{ filteredWebs.length }}
                        </span>
                        <span class="text-[12px] font-semibold text-green-100">items</span>
                    </div>
                </div>

              <div class="relative flex justify-center gap-4">
                    <!-- Search box -->
                    <label
                        class="group relative block transition-all duration-500 ease-in-out"
                        :class="scrollY >= 180 ? 'w-100' : 'w-80'">
                        <span
                            class="pointer-events-none absolute left-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center
                                rounded-full bg-green-600 text-white transition-all duration-300
                                group-focus-within:bg-green-700 group-focus-within:text-white"
                        >
                            <svg viewBox="0 0 24 24" class="h-4.5 w-4.5"
                                fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="11" cy="11" r="6.5" />
                                <path d="M16 16l4.5 4.5" />
                            </svg>
                        </span>

                        <input
                            type="text"
                            v-model="searchText"
                            placeholder="Search by name ..."
                            class="w-full rounded-full border-2 border-sky-100 bg-blue-50 py-3.5 pl-14 pr-12 shadow-lg shadow-green-600/50
                                text-sm font-semibold text-slate-800 outline-none transition-all duration-300
                                placeholder:font-medium placeholder:text-green-700
                                hover:border-sky-300 hover:bg-sky-100
                                focus:border-green-600 focus:bg-white"
                        />

                        <!-- clear (only when there is text) -->
                        <button
                            v-if="searchText"
                            type="button"
                            aria-label="Clear search"
                            class="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center
                                rounded-full bg-sky-100 text-sky-700 transition-all duration-300
                                hover:rotate-90 hover:bg-green-600 hover:text-white"
                            @click="searchText = ''"
                        >
                            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </label>
                </div>
            </div>

            <p v-if="loading" class="py-10 text-center text-slate-400">Loading products…</p>
            <div v-else-if="errorMsg" class="py-10 text-center">
                <p class="text-red-600">{{ errorMsg }}</p>
                <button
                    type="button"
                    class="mt-3 rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-green-700 cursor-pointer"
                    @click="getItemsWeb"
                >
                    Try again
                </button>
            </div>
            <p v-else-if="!webs.length" class="py-10 text-center text-slate-400">
                No products found.
            </p>
            <p v-else-if="!filteredWebs.length" class="py-10 text-center text-slate-400">
                No products match the selected filters.
            </p>

            <div class="grid grid-cols-4 gap-4 text-black" :class="shop.shopmenu?'w-full':'w-[85%]'">
                <div v-for="items in filteredWebs" :key="items._id">
                    <div
                        class="group relative flex h-full flex-col overflow-hidden rounded-md border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1  hover:shadow-xl"
                    >
                        <!-- IMAGE -->
                        <div class="relative aspect-16/10 overflow-hidden bg-slate-100">
                            <img
                                :src="imageOf(items.image, items.updatedAt)"
                                :alt="items.title"
                                class="h-full w-full cursor-zoom-in object-cover transition duration-500 group-hover:scale-105"
                                @error="onImgError"
                                @click="openZoom(items)"
                            />

                            <!-- Title tag -->
                            <span class="pointer-events-none absolute left-3 top-3 max-w-[65%] truncate rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white shadow">
                                {{ items.title }}
                            </span>

                            <!-- Discount -->
                            <span
                                v-if="discount(items) > 0"
                                class="pointer-events-none absolute bottom-3 left-3 rounded-md bg-red-600 px-2.5 py-1 text-sm font-extrabold text-white shadow"
                            >
                                -{{ discount(items) }}%
                            </span>
                        </div>

                        <!-- DETAILS -->
                        <div class="px-5 pt-4">
                            <p class="truncate text-xs font-semibold uppercase tracking-wider text-green-700">
                                {{ items.model }}
                            </p>
                            <h2 class="truncate text-xl font-extrabold text-slate-900">{{ items.brand }}</h2>

                            <!-- SPECS -->
                            <div class="mt-3 grid grid-cols-3 gap-2">
                                <div class="min-w-0 rounded-lg bg-slate-100 px-2 py-2 text-center">
                                    <p class="text-xs font-medium text-slate-500">CPU</p>
                                    <p class="truncate text-sm font-bold text-slate-900" :title="items.cpu">{{ items.cpu }}</p>
                                </div>
                                <div class="rounded-lg bg-slate-100 px-2 py-2 text-center">
                                    <p class="text-xs font-medium text-slate-500">RAM</p>
                                    <p class="text-sm font-bold text-slate-900">{{ items.ram }}</p>
                                </div>
                                <div class="rounded-lg bg-slate-100 px-2 py-2 text-center">
                                    <p class="text-xs font-medium text-slate-500">SSD</p>
                                    <p class="text-sm font-bold text-slate-900">{{ ssdLabel(items.ssd) }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- TEAR LINE -->
                        <div class="relative mt-5">
                            <div class="mx-5 border-t-2 border-dashed border-slate-300"></div>
                            <span class="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-slate-200 bg-slate-100"></span>
                            <span class="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-slate-200 bg-slate-100"></span>
                        </div>

                        <!-- PRICE + ACTIONS -->
                        <div class="mt-auto px-5 pb-5 pt-4">
                            <div class="flex items-end justify-between gap-2">
                                <div>
                                    <p v-if="discount(items) > 0" class="text-sm text-slate-500 line-through">
                                        {{ money(items.salePrice) }}$
                                    </p>
                                    <p class="text-3xl font-black leading-none text-green-700">{{ money(finalPrice(items)) }}$</p>
                                </div>

                                <!-- <p
                                    v-if="dealEnd(items)"
                                    class="text-right text-xs font-semibold"
                                    :class="dealEnd(items).over ? 'text-red-600' : 'text-slate-600'"
                                >
                                    {{ dealEnd(items).over ? 'Ended' : 'Deal ends' }}<br />
                                    {{ dealEnd(items).text }}
                                </p> -->
                            </div>

                            <div class="mt-4 flex gap-2">
                                <button class="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-green-600 hover:text-green-700">
                                    More...
                                </button>
                                <button
                                    type="button"
                                    class="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl py-2.5 text-base font-bold text-white shadow-md transition active:scale-95"
                                    :class="justAdded === items._id
                                        ? 'bg-slate-800 shadow-slate-800/30'
                                        : 'bg-linear-to-r from-green-700 to-green-700 shadow-green-500/30 hover:from-green-600 hover:to-green-600 hover:shadow-lg'"
                                    @click="buy(items)"
                                >
                                    <font-awesome-icon :icon="justAdded === items._id ? 'fa-solid fa-check' : 'fa-solid fa-cart-shopping'" />
                                    {{ justAdded === items._id ? 'Added' : 'BUY' }}
                                </button>
                            </div>

                            <p v-if="qtyInCart(items._id)" class="mt-2 text-center text-sm font-medium text-green-700">
                                {{ qtyInCart(items._id) }} in your cart
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- floating cart bar: appears after the first item is added -->
    <button
        v-if="cartCount"
        type="button"
        class="fixed bottom-10 right-6 z-40 flex cursor-pointer items-center gap-3 rounded-full
            bg-linear-to-b from-green-500 to-green-700 py-2 pl-2 pr-5 text-white
            inset-shadow-sm inset-shadow-white/40
            shadow-xl shadow-green-600/50
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-600/60
            active:translate-y-0 active:inset-shadow-md active:inset-shadow-green-900/50 active:shadow-md"
        @click="goToCart"
    >
        <span class="flex size-10 items-center justify-center rounded-full bg-white text-green-700 inset-shadow-sm inset-shadow-green-300">
            <font-awesome-icon icon="fa-solid fa-cart-shopping" />
        </span>

        <span class="font-bold">{{ cartCount }} {{ cartCount === 1 ? 'item' : 'items' }}</span>

        <span class="border-l border-white/40 pl-3 font-bold">{{ money(cartTotal) }}$</span>
    </button>

    <!-- full screen image viewer: click the dark background, press X, or press Esc to close -->
    <div
        v-if="zoomItem"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        @click="closeZoom"
    >
        <button
            type="button"
            class="absolute right-5 top-5 h-10 w-10 rounded-full bg-white/20 text-2xl text-white transition hover:bg-white/40 cursor-pointer"
            @click.stop="closeZoom"
        >
            ✕
        </button>

        <img
            :src="imageOf(zoomItem.image, zoomItem.updatedAt)"
            :alt="zoomItem.title"
            class="max-h-full max-w-full rounded-lg object-contain"
            @click.stop
            @error="onImgError"
        />
    </div>
</div>
</template>

<script>
import {useScrollEffects} from "../../handleScrolls/shopScroll.js"

import SlideReviewShop from "./slideReviewShop/SlideReviewShop.vue"
import SelectCategory from "./selectCategory/SelectCategory.vue"
import SelectBrands from "./selectBrands/SelectBrands.vue"
import BtnShop from "./btnShop/BtnShop.vue"

import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"
import { useCart } from "./UseCart.js" // change the path if you saved useCart.js somewhere else
import { shop } from "../../sharing/Sharing.js"

const API = "http://localhost:2026/api/web";

// multer saves website images in backend/public/uploadsWebsite (the database stores the filename only)
const IMG_BASE = "http://localhost:2026/uploadsWebsite/";
const FALLBACK = "/imgs/microcomputer.png";

export default {
    components: {
        SlideReviewShop,
        SelectCategory,
        SelectBrands,
        BtnShop,
    },
    setup() {
        const {scrollY} = useScrollEffects();

        const router = useRouter();
        const cart = useCart();

        const webs = ref([]);
        const loading = ref(false);
        const errorMsg = ref("");
        const setRangePrice = ref(0);
        const searchText = ref(""); // text typed in the search box

        // ---------- category (comes from SelectCategory) ----------
        // shop must be reactive in Sharing.js: export const shop = reactive({ shopmenu: true, category: 'all' })
        const onCategoryChange = (value) => {
            shop.category = value;
        };

        // ---------- CHANGED: brand / branch (comes from SelectBrands) ----------
        const selectedBrand = ref("all");

        const onBrandChange = (value) => {
            selectedBrand.value = value;
        };

        // ---------- images ----------
        const imageOf = (image, version) => {
            if (!image) return FALLBACK;
            if (/^https?:\/\//.test(image)) return image;
            const url = IMG_BASE + image.split(/[\\/]/).pop();
            return version ? `${url}?v=${new Date(version).getTime()}` : url;
        };
        const onImgError = (e) => {
            if (!e.target.src.endsWith(FALLBACK)) e.target.src = FALLBACK;
        };

        // ---------- zoom (full screen image) ----------
        const zoomItem = ref(null);

        const openZoom = (p) => {
            zoomItem.value = p;
            document.body.style.overflow = "hidden";
        };
        const closeZoom = () => {
            zoomItem.value = null;
            document.body.style.overflow = "";
        };
        const onKey = (e) => {
            if (e.key === "Escape" && zoomItem.value) closeZoom();
        };
        onMounted(() => window.addEventListener("keydown", onKey));
        onBeforeUnmount(() => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        });

        // ---------- price helpers ----------
        const discount = (p) => {
            const d = Math.ceil(Number(p.deals) || 0);
            return Math.min(Math.max(d, 0), 100);
        };
        const finalPrice = (p) => Number(p.salePrice || 0) * (1 - discount(p) / 100);

        const money = (n) =>
            Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        const ssdLabel = (gb) => {
            const n = Number(gb);
            if (!n) return "-";
            return n >= 1024 && n % 1024 === 0 ? `${n / 1024} TB` : `${n} GB`;
        };

        const dealEnd = (p) => {
            if (!p.timeOfDeals) return null;
            const d = new Date(p.timeOfDeals);
            return { text: d.toLocaleDateString(), over: d < new Date() };
        };

        // ---------- filters ----------
        const maxPrice = computed(() => {
            const top = Math.max(0, ...webs.value.map(finalPrice));
            return Math.ceil(top);
        });

        // CHANGED: a product must pass ALL filters: price slider, category, brand and search box
        const filteredWebs = computed(() => {
            const q = searchText.value.trim().toLowerCase();
            const current = String(shop.category || "all").toLowerCase();
            const brand = String(selectedBrand.value || "all").trim().toLowerCase();

            return webs.value.filter((p) => {
                const okPrice = finalPrice(p) <= setRangePrice.value;

                const okCategory =
                    current === "all" ||
                    String(p.category || "").toLowerCase() === current;

                const okBrand =
                    brand === "all" ||
                    String(p.brand || "").trim().toLowerCase() === brand;

                const okSearch =
                    !q ||
                    [p.title, p.brand].some((v) =>
                        String(v || "").toLowerCase().includes(q)
                    );

                return okPrice && okCategory && okBrand && okSearch;
            });
        });

        // number of products in each category (shown on the category buttons)
        const categoryCounts = computed(() => {
            const c = { all: webs.value.length };
            webs.value.forEach((p) => {
                const k = String(p.category || "").toLowerCase();
                c[k] = (c[k] || 0) + 1;
            });
            return c;
        });

        // CHANGED: number of products in each brand (shown on the brand buttons)
        const brandCounts = computed(() => {
            const c = { all: webs.value.length };
            webs.value.forEach((p) => {
                const k = String(p.brand || "").trim().toLowerCase();
                if (k) c[k] = (c[k] || 0) + 1;
            });
            return c;
        });

        // ---------- cart ----------
        const justAdded = ref(null);
        let addedTimer;

        const buy = (p) => {
            cart.add({
                _id: p._id,
                name: p.title,
                branch: [p.brand, p.model].filter(Boolean).join(" "),
                price: Number(finalPrice(p).toFixed(2)),
                image: imageOf(p.image),
            });
            justAdded.value = p._id;
            clearTimeout(addedTimer);
            addedTimer = setTimeout(() => (justAdded.value = null), 1200);
        };
        onBeforeUnmount(() => clearTimeout(addedTimer));

        const qtyInCart = (id) => cart.items.value.find((i) => i._id === id)?.qty || 0;

        const goToCart = () => router.push("/info");

        // ---------- load ----------
        const getItemsWeb = async () => {
            loading.value = true;
            errorMsg.value = "";
            try {
                const res = await axios.get(API);
                console.log("GET", API, "->", res.data);

                const list = Array.isArray(res.data) ? res.data : res.data?.data;
                if (!Array.isArray(list)) {
                    throw new Error('The API answered, but there is no product list in "data". Check the console (F12).');
                }

                webs.value = list;
                setRangePrice.value = maxPrice.value; // start with every product visible
            } catch (error) {
                console.log(error);
                if (error.response) {
                    errorMsg.value =
                        error.response.data?.message || `Server error ${error.response.status} on ${API}`;
                } else if (error.request) {
                    errorMsg.value = `Cannot reach the server at ${API}. Is the backend running on port 2026?`;
                } else {
                    errorMsg.value = error.message;
                }
            } finally {
                loading.value = false;
            }
        };
        onMounted(getItemsWeb);

        return {
            scrollY,

            shop,
            setRangePrice,
            searchText,
            maxPrice,
            webs,
            filteredWebs,
            categoryCounts,
            onCategoryChange,
            brandCounts,      // CHANGED
            onBrandChange,    // CHANGED
            loading,
            errorMsg,
            getItemsWeb,
            imageOf,
            onImgError,
            zoomItem,
            openZoom,
            closeZoom,
            discount,
            finalPrice,
            money,
            ssdLabel,
            dealEnd,
            justAdded,
            buy,
            qtyInCart,
            goToCart,
            cartCount: cart.count,
            cartTotal: cart.total,
        };
    },
}
</script>

<style scoped>
input{
    border: none;
}
</style>