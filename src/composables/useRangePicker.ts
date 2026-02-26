import { ref, watch } from "vue"

export function useRangePicker(model, emit) {
    const start = ref(model.value?.start || null)
    const end = ref(model.value?.end || null)
    const hovered = ref(null)

    function select(date) {
        if (!start.value) {
            start.value = date
        } else if (start.value && !end.value) {
            if (date >= start.value) end.value = date
            else start.value = date
        } else {
            start.value = date
            end.value = null
        }

        emit("update:modelValue", { start: start.value, end: end.value })
    }

    function onHover(date) {
        hovered.value = date
    }

    watch(model, (v) => {
        start.value = v?.start || null
        end.value = v?.end || null
    })

    return { start, end, hovered, select, onHover }
}
