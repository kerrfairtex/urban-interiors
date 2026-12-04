// Publishes the 150 staged wooden-product drafts (./wood/*.js, 10 per category) as live
// products. The drafts stay the source for names, specs, sizes, variants and choices (and
// the price differences of their sizes and variants); this file adds what they were missing:
// a base price, a photo, stain and finish prices, and the 3D model for dining tables.
// Photos: Pexels (free commercial license), similar style rather than the exact piece -
// see ../seed-photo-sources.md. Every product page says so in its photo note.
import { BED_WOOD_DRAFTS } from './wood/bed.js'
import { BENCH_WOOD_DRAFTS } from './wood/bench.js'
import { BUFFET_AND_SIDEBOARD_WOOD_DRAFTS } from './wood/buffet-and-sideboard.js'
import { COFFEE_TABLE_WOOD_DRAFTS } from './wood/coffee-table.js'
import { DESK_WOOD_DRAFTS } from './wood/desk.js'
import { DINING_ROOM_SETS_WOOD_DRAFTS } from './wood/dining-room-sets.js'
import { DOORS_WOOD_DRAFTS } from './wood/doors.js'
import { DRESSER_WOOD_DRAFTS } from './wood/dresser.js'
import { NIGHTSTAND_WOOD_DRAFTS } from './wood/nightstand.js'
import { SHELF_WOOD_DRAFTS } from './wood/shelf.js'
import { SHOE_RACK_WOOD_DRAFTS } from './wood/shoe-rack.js'
import { SOFA_WOOD_DRAFTS } from './wood/sofa.js'
import { TABLE_AND_CHAIR_WOOD_DRAFTS } from './wood/table-and-chair.js'
import { TV_CONSOLE_WOOD_DRAFTS } from './wood/tv-console.js'
import { WARDROBE_WOOD_DRAFTS } from './wood/ward-robe.js'

const CM_PER_FT = 30.48

const IMAGE_NOTE = 'Photo shows a similar style. Your piece is built to order to the sizes, wood and finish listed below; natural grain and color vary from piece to piece.'

// Base price (PHP) of each product, in draft order, for its first size and first variant.
// Pexels photo id of each product, in the same order; saved as /products/wood-drafts/<slug>.jpg.
const LIVE = {
    'bed': {
        drafts: BED_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [48000, 38500, 60000, 78000, 55000, 41000, 45500, 50500, 42500, 63500]
    },
    'bench': {
        drafts: BENCH_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [14000, 17500, 12500, 16000, 22000, 13500, 14500, 12000, 11000, 19000]
    },
    'buffet-and-sideboard': {
        drafts: BUFFET_AND_SIDEBOARD_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [52000, 65000, 41500, 60000, 62500, 49500, 54500, 44000, 41500, 70000]
    },
    'coffee-table': {
        drafts: COFFEE_TABLE_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [18000, 22500, 14500, 20500, 21500, 17000, 19000, 15500, 14500, 24500]
    },
    'desk': {
        drafts: DESK_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [32000, 40000, 25500, 25500, 50000, 30500, 33500, 27000, 28000, 52000]
    },
    'dining-room-sets': {
        drafts: DINING_ROOM_SETS_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [72000, 67500, 61000, 62000, 121000, 51500, 75500, 57500, 83000, 97000]
    },
    'doors': {
        drafts: DOORS_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [28000, 33500, 22500, 45000, 33500, 29500, 29500, 24000, 22500, 49000]
    },
    'dresser': {
        drafts: DRESSER_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [42000, 52500, 33500, 48500, 68000, 40000, 44000, 35500, 33500, 56500]
    },
    'nightstand': {
        drafts: NIGHTSTAND_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [9500, 12000, 7500, 7500, 13500, 9000, 10000, 8000, 7500, 11000]
    },
    'shelf': {
        drafts: SHELF_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [18000, 37500, 24000, 20500, 47000, 20000, 41000, 25500, 17000, 40500]
    },
    'shoe-rack': {
        drafts: SHOE_RACK_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [13000, 9500, 21000, 13500, 20000, 7000, 10500, 10000, 16000, 16000]
    },
    'sofa': {
        drafts: SOFA_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [85000, 58000, 64500, 81500, 47000, 54500, 71500, 105500, 49000, 87000]
    },
    'table-and-chair': {
        drafts: TABLE_AND_CHAIR_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [43500, 36000, 32500, 40000, 30500, 45500, 12000, 14000, 11500, 8500],
        // The drafts' add-on prices for extra chairs, stools and benches were far below what
        // those pieces sell for on their own, so each variant's price difference is set here.
        variantPrices: [[0, 12000], [0, 7000], [0, 14000], [0, 26000], [0, 6500], [0, 42000],
            [0, 12000], [0, 14000], [0, 600], [0, 8500]]
    },
    'tv-console': {
        drafts: TV_CONSOLE_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [34000, 42500, 27000, 33500, 57000, 32500, 35500, 29000, 27000, 46000]
    },
    'ward-robe': {
        drafts: WARDROBE_WOOD_DRAFTS, subcategory: ['new arrival'],
        prices: [62000, 77500, 49500, 43000, 104000, 59000, 65000, 52500, 71500, 69500]
    }
}

// Extra cost of a stain or finish (PHP) when it is not the product's standard (first) choice.
const STAIN_PRICES = {
    'Light Smoked Oak': 1500, 'Dark Pine': 1000, 'Dark Walnut': 1500, 'Dark Teak': 1500,
    'Honey Acacia': 0, 'Smoked Ash': 1500, 'Ebonized Oak': 2000, 'Dark Cherry': 1500,
    'Dark Narra': 1500, 'Honey': 0, 'Honey Oak': 0, 'Cherry Red': 1500, 'Light Grey Wash': 1200,
    'Dark Brown': 1200, 'Dark Oak': 1500, 'Whitewash': 1000, 'Mahogany': 1500, 'Cherry': 1500
}
const STAIN_SWATCHES = {
    'Natural Oak': '#C8955C', 'Light Smoked Oak': '#A89580', 'Natural Pine': '#D9B77E', 'Dark Pine': '#7A5638',
    'Natural Walnut': '#6B4226', 'Dark Walnut': '#4A2E1C', 'Mahogany': '#4A1F14', 'Cherry': '#9A4A33',
    'Natural Teak': '#A8743F', 'Dark Teak': '#6A4527', 'Natural Acacia': '#A0693A', 'Honey Acacia': '#B5742F',
    'Natural Ash': '#D9C9AE', 'Smoked Ash': '#9C8B76', 'Ebonized Oak': '#2B211C', 'Whitewash': '#EDE6DA',
    'Natural Cherry': '#B5654A', 'Dark Cherry': '#7A3A2A', 'Natural Narra': '#A0522D', 'Dark Narra': '#5C2E1A',
    'Natural': '#C8955C', 'Honey': '#C99A55', 'Honey Oak': '#B5742F', 'Cherry Red': '#8B2E24',
    'Natural Beech': '#D6B48A', 'Light Grey Wash': '#B3ADA3', 'Dark Brown': '#4B3222', 'Dark Oak': '#5C4033'
}
const FINISHES = {
    'Hand-rubbed oil': { price: 2000, note: 'Feels like bare wood; re-oil yearly' },
    'Matte lacquer': { price: 1500, note: 'Low-sheen, natural look' },
    'Matte wax': { price: 1000, note: 'Soft hand-waxed sheen; re-wax occasionally' },
    'Matte oil': { price: 1500, note: 'Natural matte look that soaks into the grain' },
    'Satin lacquer': { price: 1500, note: 'Wipe-clean with a soft sheen' },
    'French polish': { price: 4000, note: 'Hand-applied shellac, deep traditional shine' },
    'Teak oil': { price: 0, note: 'Keeps teak golden; re-oil every few months' },
    'Clear lacquer': { price: 0, note: 'Durable clear coat, resists water rings' },
    'Gloss lacquer': { price: 3500, note: 'High shine, several coats' },
    'Oil finish': { price: 1500, note: 'Natural oiled look; re-oil yearly' }
}

const NUMBERS = { one: 1, two: 2, three: 3, four: 4, six: 6, eight: 8 }
const countOf = (text, noun) => {
    const m = text.match(new RegExp(`(\\d+|one|two|three|four|six|eight)\\s+(?:side\\s+)?${noun}`, 'i'))
    if (m) return NUMBERS[m[1].toLowerCase()] ?? Number(m[1])
    return new RegExp(`\\b${noun.replace(/e?s$/, '')}\\b`, 'i').test(text) ? 1 : 0
}
const SEATERS = { four: 4, six: 6, eight: 8 }

// Dining tables get the interactive 3D model; its chairs and benches follow each variant.
const model3d = (category, draft) => {
    const isTable = category === 'dining-room-sets' || (category === 'table-and-chair' && /table/i.test(draft.kind))
    if (!isTable) return null
    const round = draft.sizes.some(s => /round/i.test(s.name)) || /round/i.test(draft.name)
    const pedestal = /pedestal/i.test(draft.name)
    return { model: round ? (pedestal ? 'dining-round' : 'dining-round-upholstered') : 'dining-rect', round }
}

const variantSeats = (draft, variantName) => {
    if (/table only/i.test(variantName)) return { seats: 0, bench: 0 }
    const chairs = countOf(variantName, 'chairs')
    const bench = countOf(variantName, 'benches')
    const seater = draft.name.match(/(four|six|eight)-seater/i)
    return { seats: chairs || (bench ? 0 : SEATERS[seater?.[1]?.toLowerCase()] ?? 4), bench }
}

const ftFromCm = (cm) => Math.round((cm / CM_PER_FT) * 100) / 100

const construction = ({ joinery, frame, hardware }) =>
    [joinery, frame, hardware].filter(Boolean).map(line => line.charAt(0).toUpperCase() + line.slice(1))

const toLive = (category, live, draft, i) => {
    const base = draft.sizes[0]
    const m3d = model3d(category, draft)
    return {
        productName: draft.name,
        productPrice: live.prices[i],
        category,
        subcategory: live.subcategory,
        colors: draft.options.color.map(c => ({ name: c.name, value: c.hex })),
        width: ftFromCm(base.width), length: ftFromCm(base.depth), height: ftFromCm(base.height),
        image: `/products/wood-drafts/${draft.slug}.jpg`,
        desc: draft.description,
        details: {
            weight: base.weight,
            ...(m3d ? { model: m3d.model } : {}),
            wood: { species: draft.woodSpecies, construction: construction(draft.construction) },
            size: draft.sizes.map(s => ({
                name: s.name, price: s.priceDelta,
                width: s.width, depth: s.depth, height: s.height, weight: s.weight
            })),
            variant: draft.variants.map((v, n) => ({
                name: v.name, price: live.variantPrices ? live.variantPrices[i][n] : v.priceDelta,
                ...(m3d ? variantSeats(draft, v.name) : {})
            })),
            // The first stain and finish are the standard ones, included in the price.
            stain: draft.options.stain.map((c, n) => ({
                name: c.name, swatch: STAIN_SWATCHES[c.name] || '#9a6a3c', price: n ? STAIN_PRICES[c.name] || 0 : 0
            })),
            finish: draft.options.finish.map((c, n) => {
                const { price = 0, note } = FINISHES[c.name] || {}
                return { name: c.name, price: n ? price : 0, ...(note ? { note } : {}) }
            }),
            style: draft.style,
            kind: draft.kind,
            designVariant: draft.designVariant,
            imageNote: IMAGE_NOTE
        }
    }
}

export const WOOD_DRAFTS_V1 = Object.entries(LIVE).flatMap(([category, live]) => {
    if (live.prices.length !== live.drafts.length) throw new Error(`Price count mismatch for ${category}`)
    return live.drafts.map((draft, i) => toLive(category, live, draft, i))
})
