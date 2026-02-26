<script setup>
const props = defineProps({
    day: Object,
    isSelected: Boolean,
    isInRange: Boolean,
    isStart: Boolean,
    isEnd: Boolean
})

const emit = defineEmits(["select", "hover"])
</script>

<template>
    <div class="dp-day" :class="{
        selected: isSelected,
        range: isInRange,
        'range-start': isStart,
        'range-end': isEnd
    }" @click="emit('select', day)" @mouseenter="emit('hover', day)">
        {{ day.date() }}
    </div>
</template>
