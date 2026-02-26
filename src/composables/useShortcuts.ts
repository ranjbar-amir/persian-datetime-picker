import dayjs from "dayjs"

export function useShortcuts(emit) {
    const shortcuts = [
        { label: "امروز", value: dayjs() },
        { label: "فردا", value: dayjs().add(1, "day") },
        { label: "هفته بعد", value: dayjs().add(7, "day") },
        { label: "پاک کردن", value: null }
    ]

    function applyShortcut(s) {
        emit("update:modelValue", s.value ? s.value.format("YYYY/MM/DD") : "")
    }

    return { shortcuts, applyShortcut }
}
