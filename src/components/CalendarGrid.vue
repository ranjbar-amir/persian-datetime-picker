<script setup lang="ts">
import { computed } from "vue"
import type { Dayjs } from "dayjs"

const props = defineProps < {
    current: { value: Dayjs }
} > ()

const emit = defineEmits < {
  (e: "select", day: Dayjs): void
}> ()

/**
 * days: آرایه‌ای شامل null (برای روزهای خالی ابتدای ماه)
 * و Dayjs (برای روزهای واقعی ماه)
 */
const days = computed < (Dayjs | null)[] > (() => {
    const start = props.current.value.startOf("month")
    const end = props.current.value.endOf("month")

    const list: (Dayjs | null)[] = []

    // روزهای خالی قبل از شروع ماه
    for (let i = 0; i < start.day(); i++) {
        list.push(null)
    }

    // روزهای واقعی ماه
    for (let d = 1; d <= end.date(); d++) {
        list.push(props.current.value.date(d))
    }

    return list
})
</script>

<template>
    <div class="grid grid-cols-7 gap-1 text-center">

        <div v-for="(day, index) in days" :key="day ? day.format('YYYY-MM-DD') : 'empty-' + index">
            <button v-if="day" class="p-2 rounded-lg w-full hover:bg-blue-100 dark:hover:bg-blue-900 transition"
                @click="emit('select', day)">
                {{ day.date() }}
            </button>

            <div v-else class="p-2"></div>
        </div>

    </div>
</template>
