import { useEffect, useState } from "react"


function useDebounce(value, delay) {
    const [debounceValue, setDebounceValue] = useState(value)

    useEffect(() => {
        const t = setTimeout(() => {
            setDebounceValue(value)
        }, delay)

        return () => {
            clearTimeout(t)
        }
    }, [value, delay])

    return debounceValue
}

export default useDebounce