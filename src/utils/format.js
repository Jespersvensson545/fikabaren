// Inbyggda Intl-API:er i stället för moment: samma resultat, 0 kB i bundlen
const dateFormat = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' })
const weekdayFormat = new Intl.DateTimeFormat('sv-SE', { weekday: 'long' })
const relativeFormat = new Intl.RelativeTimeFormat('sv-SE', { numeric: 'auto' })

const UNITS = [
    ['year', 365 * 24 * 60 * 60],
    ['month', 30 * 24 * 60 * 60],
    ['day', 24 * 60 * 60],
    ['hour', 60 * 60],
    ['minute', 60],
]

export const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} kr`

// "4 december 2026"
export const formatDate = (iso) => dateFormat.format(new Date(iso))

// "för 3 månader sedan"
export const fromNow = (iso) => {
    const seconds = (new Date(iso) - Date.now()) / 1000
    for (const [unit, unitSeconds] of UNITS) {
        if (Math.abs(seconds) >= unitSeconds) {
            return relativeFormat.format(Math.round(seconds / unitSeconds), unit)
        }
    }
    return 'just nu'
}

// "Måndag"
export const today = () => {
    const day = weekdayFormat.format(new Date())
    return day.charAt(0).toUpperCase() + day.slice(1)
}

// Mån–fre 07–19, lör–sön 09–17
export const isOpenNow = () => {
    const now = new Date()
    const weekend = now.getDay() === 0 || now.getDay() === 6
    const hour = now.getHours() + now.getMinutes() / 60
    const open = weekend ? 9 : 7
    const close = weekend ? 17 : 19
    return hour >= open && hour < close
}
