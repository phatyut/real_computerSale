<template>
  <div>
    <div class="w-full mx-auto rounded-xl">
      <div class="space-y-2">
        <button
          v-for="b in allBranches"
          :key="b.value"
          type="button"
          :aria-pressed="selectedBrand === b.value"
          @click="selectBrand(b.value)"
          :class="[
            'group w-full flex justify-between items-center p-2.5 border rounded-lg text-[12px] transition-all duration-200 cursor-pointer',
            selectedBrand === b.value
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 bg-white hover:bg-slate-100'
          ]"
        >
          <div class="flex gap-2 items-center">
            <input
              type="radio"
              name="brand"
              :value="b.value"
              v-model="selectedBrand"
              tabindex="-1"
              class="accent-green-600 pointer-events-none"
            />
            <p class="font-bold text-gray-800">{{ b.label }}</p>
          </div>

          <p class="text-green-700 font-bold">
            {{ counts[b.value.toLowerCase()] ?? 0 }}
          </p>
        </button>

        <p v-if="errorMsg" class="text-[12px] text-red-500">{{ errorMsg }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from "vue";
import axios from "axios";

const STORAGE_KEY = "selectedBrand";
const API_BRANCH = "http://localhost:2026/api/branch";

export default {
  props: {
    // { all: 200, hp: 80 }  (keys in lowercase, same as branch name)
    counts: { type: Object, default: () => ({}) },
  },
  emits: ["change"],
  setup(props, { emit }) {
    const branchDatas = ref([]);
    const errorMsg = ref("");

    const getSaved = () => {
      try {
        return localStorage.getItem(STORAGE_KEY) || "all";
      } catch {
        return "all";
      }
    };

    const selectedBrand = ref(getSaved());

    // "All Products" first, then the branches from the API
    const allBranches = computed(() => [
      { value: "all", label: "All Products" },
      ...branchDatas.value.map((b) => ({ value: b.name, label: b.name })),
    ]);

    const selectBrand = (value) => {
      selectedBrand.value = value;
    };

    watch(
      selectedBrand,
      (value) => {
        try {
          localStorage.setItem(STORAGE_KEY, value);
        } catch {}
        emit("change", value); // the shop page filters with this
      },
      { immediate: true }
    );

    const getBranch = async () => {
      try {
        const res = await axios.get(API_BRANCH);
        branchDatas.value = res.data.data || [];
        errorMsg.value = "";

        // if the saved branch was deleted, go back to "all"
        const exists = branchDatas.value.some((b) => b.name === selectedBrand.value);
        if (selectedBrand.value !== "all" && !exists) {
          selectedBrand.value = "all";
        }
      } catch (error) {
        errorMsg.value = "Cannot load branches.";
        console.log("get Branch:" + error);
      }
    };

    onMounted(getBranch);

    return { selectedBrand, selectBrand, allBranches, errorMsg };
  },
};
</script>