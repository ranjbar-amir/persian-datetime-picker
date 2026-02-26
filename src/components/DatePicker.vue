<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue"
import dayjs, { Dayjs } from "dayjs"
import jalaliday from "jalaliday"

import Calendar from "./Calendar.vue"
import MonthSelector from "./MonthSelector.vue"
import YearSelector from "./YearSelector.vue"
import Shortcuts from "./Shortcuts.vue"
import TimePicker from "./TimePicker.vue"

import { useRangePicker } from "../composables/useRangePicker"
import { useKeyboard } from "../composables/useKeyboard"

dayjs.extend(jalaliday)

type RangeValue = { start: string | null; end: string | null } | null

const props = defineProps < {
    modelValue: string | RangeValue
  range?: boolean
  enableTime?: boolean
  shortcuts?: boolean
  showMonthSelector?: boolean
  showYearSelector?: boolean
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
} > ()

const emit = defineEmits < {
  (e: "update:modelValue", value: string | RangeValue): void
    (e: "open"): void
        (e: "close"): void
}> ()

const open = ref(false)
const mode = ref < "day" | "month" | "year" > ("day")

const current = ref < Dayjs > (dayjs().calendar("jalali"))
const hoverDate = ref < Dayjs > (current.value)

const isRange = computed(() => !!props.range)

const range = isRange.value
    ? useRangePicker(
        computed(() => props.modelValue as RangeValue),
        (e: string, v: RangeValue) => emit(e as "update:modelValue", v)
    )
    : null

const displayValue = computed(() => {
    if (isRange.value) {
        const v = props.modelValue as RangeValue
        const s = v?.start || ""
        const e = v?.end || ""
        if (!s && !e) return ""
        return `${s || "—"}  تا  ${e || "—"}`
    } else {
        return (props.modelValue as string) || ""
    }
})

function openPanel() {
    if (props.disabled) return
    if (!open.value) {
        open.value = true
        emit("open")
    }
}

function closePanel() {
    if (open.value) {
        open.value = false
        emit("close")
    }
}

function togglePanel() {
    open.value ? closePanel() : openPanel()
}

function select(date: Dayjs) {
    if (isRange.value && range) {
        range.select(date)
    } else {
        const formatted = props.enableTime
            ? date.format("YYYY/MM/DD HH:mm")
            : date.format("YYYY/MM/DD")
        emit("update:modelValue", formatted)
        closePanel()
    }
}

function clearValue() {
    if (props.disabled) return
    emit("update:modelValue", isRange.value ? { start: null, end: null } : "")
}

const { onKeydown } = useKeyboard(hoverDate, select, closePanel)

onMounted(() => {
    window.addEventListener("keydown", onKeydown)
})

onUnmounted(() => {
    window.removeEventListener("keydown", onKeydown)
})
</script>

<template>
    <div class="relative inline-block text-right">
        <div class="flex items-center gap-1">
            <input
                class="border px-3 py-2 rounded w-56 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                :placeholder="placeholder || (range ? 'انتخاب بازه تاریخ' : 'انتخاب تاریخ')" :value="displayValue"
                :disabled="disabled" readonly @click="openPanel" />
            <button v-if="clearable && displayValue"
                class="text-xs px-2 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
                :disabled="disabled" @click="clearValue">
                پاک
            </button>
        </div>

        <transition name="fade">
            <div v-if="open" class="absolute z-50 mt-2 dp-panel w-80">
                <!-- Header -->
                <div class="dp-header">
                    <div class="flex items-center gap-2">
                        <button v-if="showYearSelector"
                            class="text-xs text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                            @click="mode = 'year'">
                            {{ current.year() }}
                        </button>

                        <button v-if="showMonthSelector"
                            class="text-xs text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                            @click="mode = 'month'">
                            {{ current.format('MMMM') }}
                        </button>
                    </div>

                    <div class="flex items-center gap-1">
                        <button class="dp-btn text-xs" @click="current = current.subtract(1, 'month')">
                            ‹
                        </button>
                        <button class="dp-btn text-xs" @click="current = current.add(1, 'month')">
                            ›
                        </button>
                    </div>
                </div>

                <!-- Body -->
                <div class="px-2 pb-2">
                    <transition name="slide-left" mode="out-in">
                        <Calendar v-if="mode === 'day'" :key="'day-' + current.format('YYYY-MM')" :current="current"
                            :range="isRange ? range : null" :hoverDate="hoverDate" @select="select" />
                    </transition>

                    <MonthSelector v-if="mode === 'month'" :current="current"
                        @select="d => { current = d; mode = 'day' }" />

                    <YearSelector v-if="mode === 'year'" :current="current"
                        @select="d => { current = d; mode = 'day' }" />
                </div>

                <!-- Time picker -->
                <TimePicker v-if="enableTime && !isRange" :value="modelValue as string"
                    @update="v => emit('update:modelValue', v)" />

                <!-- Shortcuts -->
                <Shortcuts v-if="shortcuts && !isRange" @apply="v => emit('update:modelValue', v)" />
            </div>
        </transition>
    </div>
</template>

<style scoped>
@import "../styles/base.css";
@import "../styles/theme.css";
@import "../styles/animations.css";
</style>
