<script setup>
import { ref } from "vue"

const props = defineProps({ current: Object })
const emit = defineEmits(["select"])

const base = ref(props.current.year())

function change(offset) {
    base.value += offset
}

function choose(y) {
    emit("select", props.current.year(y))
}
</script>

<template>
    <div class="p-3">
        <div class="flex justify-between mb-3">
            <button class="dp-btn" @click="change(-10)">«</button>
            <span>{{ base }}</span>
            <button class="dp-btn" @click="change(10)">»</button>
        </div>

        <div class="grid grid-cols-3 gap-2">
            <button v-for="y in 12" :key="y" class="dp-btn" @click="choose(base + y - 6)">
                {{ base + y - 6 }}
            </button>
        </div>
    </div>
</template>
