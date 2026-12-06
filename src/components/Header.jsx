import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'

export default function Header() {
    const [open, setOpen] = useState(false)
    const { count } = useCart()

    return (
        <div className="header">
            <div className="header-inner">
                <Link to="/" className="logo">
                    <img src="/images/logo.png" alt="Fikabaren" />
                </Link>

                <div className={`nav ${open ? 'nav-open' : ''}`}>
                    <NavLink to="/" end onClick={() => setOpen(false)}>
                        Hem
                    </NavLink>
                    <NavLink to="/meny" onClick={() => setOpen(false)}>
                        Meny
                    </NavLink>
                    <NavLink to="/om-oss" onClick={() => setOpen(false)}>
                        Om oss
                    </NavLink>
                    <NavLink to="/kontakt" onClick={() => setOpen(false)}>
                        Kontakt
                    </NavLink>
                </div>

                <div className="header-actions">
                    <Link
                        to="/varukorg"
                        className="cart-link"
                        aria-label={`Varukorg, ${count} produkter`}
                    >
                        <Icon name="ShoppingBag" size={22} />
                        {count > 0 && (
                            <span className="cart-count">{count}</span>
                        )}
                    </Link>
                    <button
                        className="menu-toggle"
                        onClick={() => setOpen(!open)}
                        aria-label={open ? 'Stäng meny' : 'Öppna meny'}
                        aria-expanded={open}
                    >
                        <Icon name={open ? 'X' : 'Menu'} size={24} />
                    </button>
                </div>
            </div>
        </div>
    )
}
