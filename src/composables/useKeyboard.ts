import dayjs from "dayjs"

export function useKeyboard(hoverDate, select, close) {
    function onKeydown(e) {
        if (!hoverDate.value) return

        switch (e.key) {
            case "ArrowUp":
                hoverDate.value = hoverDate.value.subtract(1, "day")
                break

            case "ArrowDown":
                hoverDate.value = hoverDate.value.add(1, "day")
                break

            case "ArrowLeft":
                hoverDate.value = hoverDate.value.subtract(7, "day")
                break

            case "ArrowRight":
                hoverDate.value = hoverDate.value.add(7, "day")
                break

            case "Enter":
                select(hoverDate.value)
                break

            case "Escape":
                close()
                break
        }
    }

    return { onKeydown }
}
