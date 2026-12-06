import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from '../components/Icon'

export default function Cart() {
    const { items, setQty, remove, total, clear } = useCart()
    const [ordered, setOrdered] = useState(false)

    if (ordered) {
        return (
            <div className="page">
                <div className="page-title">Tack för din beställning!</div>
                <p>Din fika är redo att hämtas i kassan om ca 10 minuter.</p>
                <Link to="/">Till startsidan</Link>
            </div>
        )
    }

    return (
        <div className="page">
            <div className="page-title">Varukorg</div>
            {items.length === 0 ? (
                <p>
                    Varukorgen är tom. <Link to="/meny">Till menyn</Link>
                </p>
            ) : (
                <>
                    <div className="cart">
                        {items.map(({ id, qty, product }) => (
                            <div key={id} className="cart-row">
                                <img
                                    src={product.image.replace(
                                        '.png',
                                        '-320.webp'
                                    )}
                                    width={320}
                                    height={240}
                                    className="cart-img"
                                    alt={product.name}
                                />
                                <div className="cart-name">{product.name}</div>
                                <div className="qty">
                                    <button
                                        type="button"
                                        className="btn btn-icon"
                                        onClick={() => setQty(id, qty - 1)}
                                        aria-label={`Minska antal ${product.name}`}
                                    >
                                        <Icon name="Minus" size={16} />
                                    </button>

                                    <span>{qty}</span>

                                    <button
                                        type="button"
                                        className="btn btn-icon"
                                        onClick={() => setQty(id, qty + 1)}
                                        aria-label={`Öka antal ${product.name}`}
                                    >
                                        <Icon name="Plus" size={16} />
                                    </button>
                                </div>
                                <div className="price">
                                    {formatPrice(qty * product.price)}
                                </div>
                                <button
                                    type="button"
                                    className="remove"
                                    onClick={() => remove(id)}
                                    aria-label={`Ta bort ${product.name} från varukorgen`}
                                >
                                    <Icon name="Trash2" size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total">
                        Totalt:{' '}
                        <span className="price big">{formatPrice(total)}</span>
                    </div>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => {
                            clear()
                            setOrdered(true)
                        }}
                    >
                        Beställ för upphämtning
                    </button>
                </>
            )}
        </div>
    )
}
