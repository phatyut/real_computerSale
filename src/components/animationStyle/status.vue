<template>
    <span class="relative flex size-2">
        <!-- expanding ring -->
        <span class="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping"></span>
        <!-- dot with scale animation -->
        <span class="dot-scale relative inline-flex size-2 rounded-full bg-red-500"></span>
    </span>
</template>

<style scoped>
.dot-scale {
    animation: dot-scale 1.5s ease-in-out infinite;
}
@keyframes dot-scale {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.1); }
}
</style>