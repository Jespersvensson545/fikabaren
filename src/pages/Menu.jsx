import { useRef, useState } from 'react'
import ProductCard from '../components/ProductCard'
import products, { categories } from '../data/products'

export default function Menu() {
    const [query, setQuery] = useState('')
    const [input, setInput] = useState('')
    const [category, setCategory] = useState('alla')
    const [sort, setSort] = useState('popular')

    // Egen debounce: uppdatera sökningen först 250 ms efter att användaren slutat skriva
    const timer = useRef()
    const updateQuery = (q) => {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setQuery(q), 250)
    }

    const q = query.toLowerCase()
    let filtered = products.filter(
        (p) =>
            (category === 'alla' || p.category === category) &&
            (p.name.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q))
    )
    if (sort === 'price-asc')
        filtered = [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc')
        filtered = [...filtered].sort((a, b) => b.price - a.price)
    if (sort === 'popular')
        filtered = [...filtered].sort((a, b) => b.popular - a.popular)

    const grouped = filtered.reduce((groups, p) => {
        ;(groups[p.category] ||= []).push(p)
        return groups
    }, {})
    return (
        <div className="page">
            <div className="page-title">Vår meny</div>
            <p className="muted">
                Allt bakas på plats varje morgon. Fråga personalen om
                allergener.
            </p>

            <div className="filters">
                <input
                    className="search"
                    aria-label="Sök bland bakverk och drycker"
                    placeholder="Sök bland bakverk och drycker..."
                    value={input}
                    onChange={(e) => {
                        setInput(e.target.value)
                        updateQuery(e.target.value)
                    }}
                />
                <select
                    aria-label="Sortera produkter"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="popular">Populärast</option>
                    <option value="price-asc">Pris: lägst först</option>
                    <option value="price-desc">Pris: högst först</option>
                </select>
            </div>

            <div className="chips">
                {['alla', ...Object.keys(categories)].map((c) => (
                    <button
                        key={c}
                        type="button"
                        className={`chip ${category === c ? 'chip-active' : ''}`}
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                    >
                        {c === 'alla' ? 'Alla' : categories[c]}
                    </button>
                ))}
            </div>

            {filtered.length === 0 && (
                <p>Inga produkter matchade din sökning.</p>
            )}

            {Object.keys(grouped).map((cat, groupIndex) => (
                <div key={cat} className="menu-group">
                    <h4>{categories[cat]}</h4>
                    <div className="grid">
                        {grouped[cat].map((p, productIndex) => (
                            <ProductCard
                                key={p.id}
                                product={p}
                                priority={
                                    groupIndex === 0 && productIndex === 0
                                }
                            />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
