<script setup>
import { useShortcuts } from "../composables/useShortcuts"

const emit = defineEmits(["apply"])
const { shortcuts, applyShortcut } = useShortcuts((v) => emit("apply", v))
</script>

<template>
    <div class="flex gap-2 p-2 border-t dark:border-gray-700">
        <button v-for="s in shortcuts" :key="s.label" class="dp-btn bg-gray-100 dark:bg-gray-700"
            @click="applyShortcut(s)">
            {{ s.label }}
        </button>
    </div>
</template>
