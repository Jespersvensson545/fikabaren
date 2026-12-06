import { useState } from 'react'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [done, setDone] = useState(false)

    return (
        <div className="newsletter">
            <h4>Få veckans bakverk i inkorgen</h4>
            {done ? (
                <p>Tack! Vi hör av oss snart.</p>
            ) : (
                <div className="newsletter-form">
                    <input
                        placeholder="Din e-postadress"
                        aria-label="Din e-postadress"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => email && setDone(true)}
                    >
                        Prenumerera
                    </button>
                </div>
            )}
        </div>
    )
}
