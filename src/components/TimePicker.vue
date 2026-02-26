<script setup>
import dayjs from "dayjs"

const props = defineProps({ value: String })
const emit = defineEmits(["update"])

const hour = ref(0)
const minute = ref(0)

function update() {
    const d = dayjs(props.value).hour(hour.value).minute(minute.value)
    emit("update", d.format("YYYY/MM/DD HH:mm"))
}
</script>

<template>
    <div class="flex gap-2 p-2 border-t dark:border-gray-700">
        <input type="number" v-model="hour" min="0" max="23" class="w-14 dp-btn" @input="update" />
        <input type="number" v-model="minute" min="0" max="59" class="w-14 dp-btn" @input="update" />
    </div>
</template>
