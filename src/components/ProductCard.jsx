import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from './Icon'

export default function ProductCard({ product, priority = false }) {
    const { add } = useCart()
    const imageSmall = product.image.replace('.png', '-320.webp')
    const imageLarge = product.image.replace('.png', '-640.webp')

    return (
        <div className="card">
            <Link to={`/meny/${product.id}`}>
                <img
                    src={imageLarge}
                    srcSet={`${imageSmall} 320w, ${imageLarge} 640w`}
                    sizes="(max-width: 595px) calc(100vw - 48px),
                    (max-width: 883px) calc((100vw - 76px) / 2),
                    (max-width: 1171px) calc((100vw - 104px) / 3),
                    267px"
                    width={640}
                    height={480}
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    className="card-img"
                    alt={product.name}
                />
            </Link>
            <div className="card-body">
                <div className="card-title">{product.name}</div>
                <p className="card-desc">{product.description}</p>
                <div className="card-footer">
                    <span className="price">{formatPrice(product.price)}</span>
                    <button
                        type="button"
                        className="btn btn-icon"
                        onClick={() => add(product.id)}
                        aria-label={`Lägg ${product.name} i varukorgen`}
                    >
                        <Icon name="Plus" size={18} />
                    </button>
                </div>
                <Link to={`/meny/${product.id}`} className="read-more">
                    Läs mer
                </Link>
            </div>
        </div>
    )
}
