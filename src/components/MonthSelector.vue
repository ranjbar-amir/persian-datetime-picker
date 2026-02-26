<script setup>
const props = defineProps({ current: Object })
const emit = defineEmits(["select"])

const months = [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
]

function choose(i) {
    emit("select", props.current.month(i))
}
</script>

<template>
    <div class="grid grid-cols-3 gap-2 p-3">
        <button v-for="(m, i) in months" :key="i" class="dp-btn" @click="choose(i)">
            {{ m }}
        </button>
    </div>
</template>
