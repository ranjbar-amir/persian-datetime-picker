<script setup>
const emit = defineEmits(["close"])
</script>

<template>
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm"
        @click.self="emit('close')">
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 animate-scale-fade">
            <slot />
        </div>
    </div>
</template>

<style scoped>
@keyframes scale-fade {
    0% {
        opacity: 0;
        transform: scale(0.85);
    }

    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.animate-scale-fade {
    animation: scale-fade 0.15s ease-out;
}
</style>
