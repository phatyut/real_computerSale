<template>
  <div class="w-full mx-auto rounded-xl">
    <div class="space-y-2">
      <button
        v-for="cat in allCategories"
        :key="cat.name"
        type="button"
        :aria-pressed="selectedCategory === cat.name"
        @click="selectCategory(cat.name)"
        :class="[
          'group w-full flex justify-between items-center p-2.5 border rounded-lg text-[12px] transition-all duration-200 cursor-pointer',
          selectedCategory === cat.name
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 bg-white hover:bg-slate-100'
        ]"
      >
        <div class="flex gap-2 items-center">
          <input
            type="radio"
            name="category"
            :value="cat.name"
            v-model="selectedCategory"
            tabindex="-1"
            class="accent-green-600 pointer-events-none"
          />
          <p class="font-bold text-gray-800">{{ cat.label }}</p>
        </div>
        <p class="text-green-700 font-bold">{{ counts[cat.name.toLowerCase()] ?? 0 }}</p>
      </button>
    </div>
  </div>
</template>



<script>
import { ref, watch, computed, onMounted } from "vue";
import axios from "axios";

const API_CATEGORY = "http://localhost:2026/api/category";

export default {
  props: {
    // { all: 200, laptop: 80, desktop: 50 }  (keys in lowercase)
    counts: { type: Object, default: () => ({}) },
  },
  emits: ["change"],
  setup(props, { emit }) {
    const categoryDatas = ref([]);

    // always start on "all" when the page opens
    const selectedCategory = ref("all");

    const allCategories = computed(() => [
      { name: "all", label: "All Products" },
      ...categoryDatas.value.map((c) => ({ name: c.name, label: c.name })),
    ]);

    const selectCategory = (value) => {
      selectedCategory.value = value;
    };

    // immediate: true sends "all" to the shop page on first load
    watch(
      selectedCategory,
      (value) => emit("change", value),
      { immediate: true }
    );

    const getCategory = async () => {
      try {
        const res = await axios.get(API_CATEGORY);
        categoryDatas.value = res.data.data || [];
      } catch (error) {
        console.log("get Category:" + error);
      }
    };

    onMounted(getCategory);

    return { selectedCategory, selectCategory, allCategories };
  },
};
</script>


<!-- store in local marchine -->
<!-- 
<script>
import { ref, watch, computed, onMounted } from "vue";
import axios from "axios";

const STORAGE_KEY = "selectedCategory";
const API_CATEGORY = "http://localhost:2026/api/category";

export default {
  props: {
    // { all: 200, laptop: 80, desktop: 50 }  (keys in lowercase)
    counts: { type: Object, default: () => ({}) },
  },
  emits: ["change"],
  setup(props, { emit }) {
    const categoryDatas = ref([]);

    // do not check the API list here, it is not loaded yet at this point
    const getSaved = () => {
      try {
        return localStorage.getItem(STORAGE_KEY) || "all";
      } catch {
        return "all";
      }
    };

    const selectedCategory = ref(getSaved());

    // "All" button first, then the categories from the API
    const allCategories = computed(() => [
      { name: "all", label: "All Products" },
      ...categoryDatas.value.map((c) => ({ name: c.name, label: c.name })),
    ]);

    const selectCategory = (value) => {
      selectedCategory.value = value;
    };

    watch(
      selectedCategory,
      (value) => {
        try {
          localStorage.setItem(STORAGE_KEY, value);
        } catch {}
        emit("change", value); // the shop page filters the products with this
      },
      { immediate: true }
    );

    const getCategory = async () => {
      try {
        const res = await axios.get(API_CATEGORY);
        categoryDatas.value = res.data.data || [];
      } catch (error) {
        console.log("get Category:" + error);
      }
    };

    onMounted(getCategory);

    return { selectedCategory, selectCategory, allCategories };
  },
};
</script> -->