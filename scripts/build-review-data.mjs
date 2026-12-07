// Räknar fram recensionsdatan vid bygget i stället för i webbläsaren.
// Läser alla 2 500 recensioner och skriver en liten fil med bara det sidorna visar.
import { readFileSync, writeFileSync } from 'node:fs'
import products from '../src/data/products.js'
import { scoreProducts, latestReviews } from '../src/utils/recommendations.js'

const reviews = JSON.parse(
    readFileSync(new URL('../src/data/reviews.json', import.meta.url), 'utf8')
)

// Bara de fält som ReviewList visar
const pick = ({ id, author, rating, date, text }) => ({
    id,
    author,
    rating,
    date,
    text
})

const byProduct = {}
for (const product of products) {
    const productReviews = latestReviews(
        reviews.filter((r) => r.productId === product.id),
        Infinity
    )
    const avg = productReviews.length
        ? productReviews.reduce((sum, r) => sum + r.rating, 0) /
          productReviews.length
        : 0
    byProduct[product.id] = {
        avg: Math.round(avg * 10) / 10,
        count: productReviews.length,
        latest: productReviews.slice(0, 5).map(pick)
    }
}

const summary = {
    total: reviews.length,
    favorites: scoreProducts(products, reviews)
        .slice(0, 6)
        .map((p) => p.id),
    latest: latestReviews(reviews, 3).map(pick),
    byProduct
}

writeFileSync(
    new URL('../src/data/review-summary.json', import.meta.url),
    JSON.stringify(summary)
)
console.log('review-summary.json skapad')
