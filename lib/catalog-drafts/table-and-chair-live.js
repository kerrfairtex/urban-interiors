// Publishes the 15 staged Table and chair drafts (./table-and-chair.js) as live products.
// The drafts stay the source for names, specs, sizes, variants and choices; this file adds
// what they were missing: prices (PHP), a photo, the 3D model and the price of each choice.
// Photos: Pexels (free commercial license), similar style rather than the exact piece -
// see ../seed-photo-sources.md. Every product page says so in its photo note.
import { TABLE_AND_CHAIR_DRAFTS } from './table-and-chair.js'

const CM_PER_FT = 30.48

const IMAGE_NOTE = 'Photo shows a similar style. Your piece is built to order to the sizes, wood and finish listed below; natural grain and color vary from piece to piece.'

// Extra cost of each wood stain and finish (PHP) when it is not the product's standard
// (first) choice; any choice not listed adds nothing.
const STAIN_PRICES = {
    'Honey Oak': 0, 'Smoked Oak': 1500, 'Dark Oak': 1500, 'Fumed Oak': 2000, 'Light Smoke': 1200,
    'Dark Walnut': 1500, 'Ebony': 2000, 'Dark Cherry': 1500, 'Walnut': 1500, 'Smoked Ash': 1500,
    'Dark Teak': 1500, 'Honey': 0, 'Grey wash': 1200, 'Whitewash': 0, 'Honey teak': 0, 'Weathered grey': 1500,
    'Dark Mahogany': 0
}
const STAIN_SWATCHES = {
    'Natural': '#C8955C', 'Honey Oak': '#B5742F', 'Smoked Oak': '#8A7057', 'Dark Oak': '#5C4033',
    'Fumed Oak': '#6E5C4B', 'Light Smoke': '#A89580', 'Natural Walnut': '#6B4226', 'Dark Walnut': '#4A2E1C',
    'Ebony': '#2B211C', 'Natural Cherry': '#B5654A', 'Dark Cherry': '#7A3A2A', 'Walnut': '#6B4226',
    'Natural Ash': '#D9C9AE', 'Smoked Ash': '#9C8B76', 'Natural Teak': '#A8743F', 'Dark Teak': '#6A4527',
    'Honey': '#C99A55', 'Dark Mahogany': '#4A1F14', 'Whitewash': '#EDE6DA', 'Grey wash': '#B3ADA3',
    'Natural teak': '#A8743F', 'Honey teak': '#B98243', 'Weathered grey': '#9A8F80'
}
const FINISHES = {
    'Hand-rubbed oil & wax': { price: 2500, note: 'Feels like bare wood; re-oil yearly' },
    'Matte lacquer': { price: 1500, note: 'Low-sheen, natural look' },
    'Satin polyurethane': { price: 0, note: 'Wipe-clean, resists water rings and scratches' },
    'High-gloss lacquer': { price: 3500, note: 'Mirror-like shine, 5 coats' },
    'Water-based satin varnish': { price: 0, note: 'Low-odour, child-safe once cured' },
    'Matte paint': { price: 1000, note: 'Solid painted color in the chosen shade' },
    'Teak oil': { price: 0, note: 'Keeps teak golden outdoors; re-oil every few months' },
    'Marine varnish': { price: 3000, note: 'Hard-wearing gloss for sun and rain' }
}

// price: base price (PHP) for the first size and first variant.
// sizes / variants: price difference of each option, in draft order.
// model: 3D model drawn on the product page; seats (chairs) and bench per variant drive it.
// chairs: chair count per variant where the draft's seat count includes bench seats.
const LIVE = {
    'scandinavian-oak-round-dining-set': {
        image: 7, price: 42000, subcategory: ['new arrival'], model: 'dining-round',
        sizes: [0, 6000], variants: [0, -8000, -16000]
    },
    'mid-century-walnut-dining-table-with-bench': {
        image: 8, price: 72000, subcategory: ['featured', 'new arrival'], model: 'dining-rect',
        sizes: [0, 12000], variants: [0, 4000, -26000], benches: [1, 0, 0], chairs: [2, 4, 0]
    },
    'rustic-reclaimed-pine-farmhouse-table-with-benches': {
        image: 9, price: 45000, subcategory: ['new arrival'], model: 'dining-rect',
        sizes: [0, 8000], variants: [0, 3000, -14000], benches: [2, 1, 0], chairs: [0, 2, 0]
    },
    'industrial-steel-and-wood-dining-set': {
        image: 10, price: 39500, subcategory: ['new arrival'], model: 'dining-rect',
        sizes: [0, 6500], variants: [0, 9000, -15000]
    },
    'shaker-cherry-dining-table-with-ladder-back-chairs': {
        image: 11, price: 85000, subcategory: ['featured'], model: 'dining-rect',
        sizes: [0, 10000], variants: [0, -14000, -42000]
    },
    'minimalist-ash-extendable-dining-table': {
        image: 12, price: 48000, subcategory: ['new arrival'], model: 'dining-rect',
        // One table that extends, so a single size: closed 140 cm, 180 cm with the leaf in.
        sizes: [0], sizeNames: ['140 cm, extends to 180 cm'], variants: [0, -7000, -14000]
    },
    'japandi-oak-low-table-set': {
        image: 13, price: 32000, subcategory: ['trending'],
        sizes: [0, 4000], variants: [0, -10000]
    },
    'classic-mahogany-writing-desk-with-upholstered-chair': {
        image: 14, price: 46000, subcategory: ['new arrival'],
        sizes: [0, 5000], variants: [0, -9000]
    },
    'mid-century-teak-sit-stand-desk-with-stool': {
        image: 15, price: 38000, subcategory: ['trending'],
        sizes: [0, 3500], variants: [0, -4500]
    },
    'montessori-birch-kids-activity-table-with-two-chairs': {
        image: 16, price: 9500, subcategory: ['new arrival'],
        sizes: [0, 2000], variants: [0, 3500, -4000]
    },
    'industrial-bistro-pub-table-with-two-stools': {
        image: 17, price: 22000, subcategory: ['new arrival'],
        sizes: [0, 2500], variants: [0, 8000, -9000]
    },
    'coastal-whitewashed-breakfast-nook-set-with-bench': {
        image: 18, price: 34000, subcategory: ['new arrival'], model: 'dining-rect',
        sizes: [0, 4000], variants: [0, -7000, -16000], benches: [1, 1, 0], chairs: [2, 0, 0]
    },
    'bohemian-rattan-and-teak-outdoor-dining-set': {
        image: 19, price: 68000, subcategory: ['new arrival'], model: 'dining-rect',
        sizes: [0, 12000], variants: [0, 16000, -30000]
    },
    'art-deco-mahogany-card-table-set': {
        image: 20, price: 36000, subcategory: ['new arrival'], model: 'dining-rect',
        sizes: [0, 4000], variants: [0, 12000, -15000]
    },
    'craftsman-quarter-sawn-oak-workstation-with-stool': {
        image: 21, price: 34000, subcategory: ['new arrival'],
        sizes: [0, 5000], variants: [0, 4500, -5500]
    }
}

const ftFromCm = (cm) => Math.round((cm / CM_PER_FT) * 100) / 100

const construction = ({ joinery, frame, hardware }) =>
    [...joinery.split(/;\s*/), frame, hardware].filter(Boolean)
        .map(line => line.charAt(0).toUpperCase() + line.slice(1))

const toLive = (draft) => {
    const live = LIVE[draft.slug]
    if (!live) throw new Error(`No live data for draft ${draft.slug}`)
    const sizes = draft.sizes.slice(0, live.sizes.length)
    const base = sizes[0]
    const image = `/products/table-and-chair-${String(live.image).padStart(2, '0')}.jpg`
    return {
        productName: draft.name,
        productPrice: live.price,
        subcategory: live.subcategory,
        colors: draft.options.color.map(c => ({ name: c.name, value: c.hex })),
        width: ftFromCm(base.width), length: ftFromCm(base.depth), height: ftFromCm(base.height),
        image,
        desc: draft.description,
        details: {
            weight: live.sizeNames ? draft.sizes.at(-1).weight : base.weight,
            ...(live.model ? { model: live.model } : {}),
            wood: { species: draft.woodSpecies, construction: construction(draft.construction) },
            size: sizes.map((s, i) => ({
                name: live.sizeNames?.[i] || s.name,
                price: live.sizes[i],
                width: s.width, depth: s.depth, height: s.height,
                weight: live.sizeNames ? draft.sizes.at(-1).weight : s.weight
            })),
            variant: draft.variants.map((v, i) => ({
                name: v.name,
                price: live.variants[i],
                seats: live.chairs ? live.chairs[i] : v.seats,
                ...(live.benches ? { bench: live.benches[i] } : {})
            })),
            // The first stain and finish are the standard ones, included in the price.
            stain: draft.options.stain.map((c, i) => ({
                name: c.name, swatch: STAIN_SWATCHES[c.name] || '#9a6a3c', price: i ? STAIN_PRICES[c.name] || 0 : 0
            })),
            finish: draft.options.finish.map((c, i) => {
                const { price = 0, note } = FINISHES[c.name] || {}
                return { name: c.name, price: i ? price : 0, ...(note ? { note } : {}) }
            }),
            style: draft.style,
            kind: draft.kind,
            imageNote: IMAGE_NOTE
        }
    }
}

export const TABLE_AND_CHAIR_V3 = TABLE_AND_CHAIR_DRAFTS.map(toLive)
