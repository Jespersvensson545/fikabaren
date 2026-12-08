import { useState } from 'react'

export default function PromoBanner() {
    // Visas direkt i stället för efter 1,8 s, så att sidan inte hoppar (CLS)
    const [visible, setVisible] = useState(true)

    if (!visible) return null

    return (
        <div className="promo">
            <span>
                ☕ Veckans erbjudande: Kaffe + kanelbulle för 59 kr! Gäller
                t.o.m. söndag.
            </span>
            <button
                type="button"
                className="promo-close"
                aria-label="Stäng erbjudandet"
                onClick={() => setVisible(false)}
            >
                ✕
            </button>
        </div>
    )
}
