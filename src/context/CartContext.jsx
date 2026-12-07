import { createContext, useContext, useEffect, useState } from 'react'
import products from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('fikabaren-cart')) || []
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('fikabaren-cart', JSON.stringify(items))
    }, [items])

    const add = (id) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.id === id)
            if (existing)
                return prev.map((i) =>
                    i.id === id ? { ...i, qty: i.qty + 1 } : i
                )
            return [...prev, { id, qty: 1 }]
        })
    }

    const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))

    const setQty = (id, qty) =>
        setItems((prev) =>
            prev
                .map((i) => (i.id === id ? { ...i, qty } : i))
                .filter((i) => i.qty > 0)
        )

    const clear = () => setItems([])

    const detailed = items
        .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
        .filter((i) => i.product)
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const total = detailed.reduce((sum, i) => sum + i.qty * i.product.price, 0)

    return (
        <CartContext.Provider
            value={{
                items: detailed,
                add,
                remove,
                setQty,
                clear,
                count,
                total
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
