<script setup>
import DayCell from "./DayCell.vue"

const props = defineProps({
    current: Object,
    range: Object,
    hoverDate: Object
})

const emit = defineEmits(["select"])

const days = computed(() => {
    const start = props.current.startOf("month").startOf("week")
    const end = props.current.endOf("month").endOf("week")

    const arr = []
    let d = start

    while (d.isBefore(end)) {
        arr.push(d)
        d = d.add(1, "day")
    }

    return arr
})

function isSelected(day) {
    if (!props.range) return false
    return (
        day.format("YYYY/MM/DD") === props.range.start ||
        day.format("YYYY/MM/DD") === props.range.end
    )
}

function isInRange(day) {
    if (!props.range?.start || !props.range?.end) return false
    return day.isAfter(props.range.start) && day.isBefore(props.range.end)
}
</script>

<template>
    <div class="dp-grid">
        <DayCell v-for="d in days" :key="d.format('YYYY-MM-DD')" :day="d" :isSelected="isSelected(d)"
            :isInRange="isInRange(d)" :isStart="d.format('YYYY/MM/DD') === range?.start"
            :isEnd="d.format('YYYY/MM/DD') === range?.end" @select="emit('select', d)" @hover="hoverDate = d" />
    </div>
</template>
