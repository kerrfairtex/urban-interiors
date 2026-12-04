// Builds a staged wooden product in the same shape as the Table and chair drafts.
// Published by ../wood-live.js (seed:wood-drafts-v1), which adds the base price, photo,
// stain and finish prices and 3D model; `published`, `basePrice` and `images` here are unused.
// Size tuples: [name, width, depth, height (cm), weight (kg), priceDelta (PHP)].
// Variant tuples: [name, priceDelta (PHP)]. Color tuples: [name, hex].

const NO_PHOTOS = { front: null, back: null, side: null, top: null, detail: null }

const slugify = (name) => name.toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const withoutAddOn = (names) => names.map((name) => ({ name, priceDelta: 0 }))

export const buildWoodProduct = (category, spec) => ({
    name: spec.name,
    slug: slugify(spec.name),
    category,
    style: spec.style,
    kind: spec.kind,
    designVariant: spec.designVariant,
    description: spec.description,
    published: false,
    basePrice: 0,
    priceStatus: 'placeholder',
    images: { ...NO_PHOTOS },
    woodSpecies: spec.woodSpecies,
    construction: { joinery: spec.joinery, frame: spec.frame, hardware: spec.hardware },
    sizes: spec.sizes.map(([name, width, depth, height, weight, priceDelta = 0]) =>
        ({ name, width, depth, height, weight, priceDelta })),
    variants: spec.variants.map(([name, priceDelta = 0]) => ({ name, priceDelta })),
    options: {
        stain: withoutAddOn(spec.stains),
        finish: withoutAddOn(spec.finishes),
        color: spec.colors.map(([name, hex]) => ({ name, hex, priceDelta: 0 }))
    }
})
