<template>
<div class=" flex gap-2 rounded-full bg-green-600 ">
   <button
    type="button"
    @click="switchTool"
    aria-label="Toggle menu"
    class="flex cursor-pointer items-center gap-3 rounded-full border border-green-600 py-1 pl-1 pr-5
           transition-all duration-500 ease-in-out focus:outline-none"
    :class="shop.shopmenu ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-50'"
>
    <span
        class="relative size-9 rounded-full transition-all duration-500"
        :class="shop.shopmenu ? 'bg-white rotate-180' : 'bg-green-600'"
    >
        <span class="absolute left-1/2 top-1/2 -ml-2 mt-[-1.25px] h-[2.5px] w-4 rounded-full transition-all duration-500"
              :class="shop.shopmenu ? 'rotate-45 bg-green-600' : '-translate-y-1.25 bg-white'"></span>
        <span class="absolute left-1/2 top-1/2 -ml-2 mt-[-1.25px] h-[2.5px] w-4 rounded-full transition-all duration-300"
              :class="shop.shopmenu ? 'scale-x-0 opacity-0' : 'bg-white'"></span>
        <span class="absolute left-1/2 top-1/2 -ml-2 mt-[-1.25px] h-[2.5px] w-4 rounded-full transition-all duration-500"
              :class="shop.shopmenu ? '-rotate-45 bg-green-600' : 'translate-y-1.25 bg-white'"></span>
    </span>
    <span class="text-[13px] font-bold uppercase tracking-widest">Options</span>
</button>

    <!-- <button
        v-for="c in categories"
        :key="c.value"
        type="button"
        class="py-2 px-5 font-bold rounded-full text-[13px] border border-slate-100 cursor-pointer"
        :class="shop.category === c.value ? 'bg-green-700 text-white' : 'bg-slate-50 text-gray-900'"
        @click="shop.category = c.value"
    >
        {{ c.label }}
    </button> -->
</div>
</template>

<script>
import { watch } from "vue";
import { shop } from "../../../sharing/Sharing";

export default {
    setup() {
        // "value" must match the category saved on each product (WebModel.category)
        const categories = [
            { label: "All", value: "all" },
            { label: "Gaming", value: "gaming" },
            { label: "Labtops", value: "Labtops" },
            { label: "Desktops", value: "Desktops" },
            { label: "Components", value: "Components" },
            { label: "Accessaries", value: "Accessaries" },
            { label: "test", value: "test" },
        ];

        // start with the saved choice (or "all"); no change needed in Sharing.js
        if (!shop.category) shop.category = localStorage.getItem("btncheckstyle") || "all";

        // remember the choice after a page refresh
        watch(() => shop.category, (v) => localStorage.setItem("btncheckstyle", v));

        const switchTool = () => {
            shop.shopmenu = !shop.shopmenu;
        };

        return {
            categories,
            shop,
            switchTool,
        };
    },
};
</script>