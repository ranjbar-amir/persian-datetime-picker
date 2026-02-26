<script setup>
const props = defineProps({
    current: Object
})

function next() {
    props.current.value = props.current.value.add(1, "month")
}

function prev() {
    props.current.value = props.current.value.subtract(1, "month")
}
</script>

<template>
    <div class="flex justify-between items-center mb-3 px-2">
        <button class="px-2 py-1 hover:bg-gray-200 rounded" @click="prev">‹</button>

        <div class="font-bold text-lg dark:text-white">
            {{ current.value.format("jMMMM jYYYY") }}
        </div>

        <button class="px-2 py-1 hover:bg-gray-200 rounded" @click="next">›</button>
    </div>
</template>
