import {
    ArrowLeft,
    AtSign,
    Camera,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Star,
    Trash2,
    Users,
    X
} from 'lucide-react'

// Bara de ikoner som faktiskt används. Då kan Vite ta bort resten (tree shaking).
const icons = {
    ArrowLeft,
    AtSign,
    Camera,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Star,
    Trash2,
    Users,
    X
}

export default function Icon({ name, size = 20, ...props }) {
    const Component = icons[name]
    if (!Component) return null
    return <Component size={size} {...props} />
}
