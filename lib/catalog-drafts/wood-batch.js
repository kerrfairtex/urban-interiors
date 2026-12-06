// Fourteen 100% solid-wood products with verified photos (five standard views where
// available). Photos are Pexels stock images of a similar style, not the exact finished
// piece; see the image note on each product and lib/seed-photo-sources.md for the photo IDs.
// The first size and first variant are the standard, zero-price choice, so "From" and the
// default selection stay predictable.
const VIEW_KEYS = ['front', 'back', 'side', 'top', 'detail']
const VIEW_DIR = '/products/wood-batch'
const IMAGE_NOTE = 'Photo shows a similar style. Your piece is built to order to the sizes, wood and finish listed below; natural grain and color vary from piece to piece.'

const OAK_STAINS = [
    { name: 'Natural clear', swatch: '#C8955C', price: 0 },
    { name: 'Golden oak', swatch: '#B5742F', price: 0 },
    { name: 'Smoked oak', swatch: '#5C4033', price: 1800 },
    { name: 'Ebonized oak', swatch: '#2B211C', price: 2600 }
]

const WALNUT_STAINS = [
    { name: 'Natural walnut', swatch: '#6B4226', price: 0 },
    { name: 'Dark walnut', swatch: '#4A2E1C', price: 1800 },
    { name: 'Smoked espresso', swatch: '#35251D', price: 2600 },
    { name: 'Whitewash', swatch: '#EDE6DA', price: 2200 }
]

const PINE_STAINS = [
    { name: 'Natural pine', swatch: '#D9B77E', price: 0 },
    { name: 'Honey pine', swatch: '#C99A55', price: 0 },
    { name: 'Whitewash', swatch: '#EDE6DA', price: 1800 },
    { name: 'Smoked pine', swatch: '#7A5638', price: 2200 }
]

const ACACIA_STAINS = [
    { name: 'Natural acacia', swatch: '#A0693A', price: 0 },
    { name: 'Dark acacia', swatch: '#6B4226', price: 1800 },
    { name: 'Smoked acacia', swatch: '#4A2E1C', price: 2400 },
    { name: 'Whitewash', swatch: '#EDE6DA', price: 2000 }
]

const TEAK_STAINS = [
    { name: 'Natural teak', swatch: '#A8743F', price: 0 },
    { name: 'Honey teak', swatch: '#B5742F', price: 0 },
    { name: 'Smoked teak', swatch: '#6A4527', price: 2000 },
    { name: 'Dark teak', swatch: '#4A2E1C', price: 2600 }
]

const DOOR_STAINS = [
    { name: 'Natural oak', swatch: '#C8955C', price: 0 },
    { name: 'Golden oak', swatch: '#B5742F', price: 0 },
    { name: 'Smoked oak', swatch: '#5C4033', price: 1800 },
    { name: 'Whitewash', swatch: '#EDE6DA', price: 2000 }
]

const FINISHES = [
    { name: 'Hardwax oil', price: 0, note: 'Natural feel; refresh periodically with care oil' },
    { name: 'Matte lacquer', price: 1500, note: 'Low-sheen, wipe-clean surface' },
    { name: 'Satin lacquer', price: 2000, note: 'Durable soft sheen for busy rooms' }
]

const stainSetFor = (slug = '', species = '') => {
    const s = species.toLowerCase()
    if (slug === 'oak-paneled-door') return DOOR_STAINS
    if (s.includes('walnut')) return WALNUT_STAINS
    if (s.includes('pine')) return PINE_STAINS
    if (s.includes('acacia')) return ACACIA_STAINS
    if (s.includes('teak')) return TEAK_STAINS
    return OAK_STAINS
}

const batchProduct = ({ slug, stains, finishes = FINISHES, views, ...product }) => {
    const viewEntries = views || Object.fromEntries(VIEW_KEYS.map(key => [key, `${VIEW_DIR}/${slug}-${key}.webp`]))
    return {
        ...product,
        image: viewEntries.front || Object.values(viewEntries)[0],
        images: Object.values(viewEntries),
        details: {
            ...product.details,
            views: viewEntries,
            stain: stains || stainSetFor(slug, product.details?.wood?.species),
            finish: finishes,
            imageNote: IMAGE_NOTE
        }
    }
}

export const WOOD_BATCH_V1 = [
    batchProduct({
        slug: 'oak-slatted-chair',
        productName: 'Solid Oak Slatted Dining Chair',
        productPrice: 6500,
        category: 'table-and-chair',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural oak', value: '#C8955C' },
            { name: 'Smoked oak', value: '#5C4033' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 48 / 30.48, length: 52 / 30.48, height: 88 / 30.48,
        desc: 'A solid oak chair with a five-slat back, flat seat and square legs. The slats let air through while the mortise-and-tenon frame keeps the seat firm, and the slightly rounded edges feel good against the back.',
        details: {
            weight: 5.5,
            wood: {
                species: 'Solid American white oak',
                construction: [
                    'Solid oak seat and five-slat back',
                    'Mortise-and-tenon frame with corner blocks',
                    'Hand-sanded edges and a plain top-grain finish',
                    'Wooden glides for hard floors'
                ]
            },
            size: [
                { name: 'Standard seat', price: 0, width: 48, depth: 52, height: 88, weight: 5.5 },
                { name: 'Counter height', price: 1800, width: 46, depth: 50, height: 105, weight: 5.2 },
                { name: 'Bar height', price: 3200, width: 46, depth: 50, height: 110, weight: 5.2 }
            ],
            variant: [
                { name: 'Single chair', price: 0, seats: 1 },
                { name: 'Pair of chairs', price: 12000, seats: 2 },
                { name: 'Four-chair set', price: 24000, seats: 4 }
            ],
            style: 'Slatted mid-century',
            kind: 'chair',
            designVariant: 'Five-slat back'
        }
    }),

    batchProduct({
        slug: 'oak-six-seat-dining-set',
        productName: 'Solid Oak Six-Seater Dining Set',
        productPrice: 52000,
        category: 'dining-room-sets',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural oak', value: '#C8955C' },
            { name: 'Golden oak', value: '#B5742F' },
            { name: 'Smoked oak', value: '#5C4033' }
        ],
        width: 140 / 30.48, length: 85 / 30.48, height: 76 / 30.48,
        desc: 'A solid oak dining set with a thick trestle-style table and matching ladder-back chairs. The table is sized for everyday meals, the chairs have a comfortable flat seat, and the whole set can be ordered as a table-only piece or with four, six or eight chairs.',
        details: {
            weight: 68,
            wood: {
                species: 'Solid American white oak',
                construction: [
                    'Solid oak tabletop with breadboard ends',
                    'Trestle base with mortise-and-tenon joints',
                    'Solid ladder-back chairs with hand-cut spindles',
                    'Fixed legs and threaded leveling glides'
                ]
            },
            size: [
                { name: '4-seat set · 140 × 85 cm', price: 0, width: 140, depth: 85, height: 76, weight: 52, seats: 4 },
                { name: '6-seat set · 180 × 95 cm', price: 12000, width: 180, depth: 95, height: 76, weight: 68, seats: 6 },
                { name: '8-seat set · 220 × 100 cm', price: 24000, width: 220, depth: 100, height: 76, weight: 86, seats: 8 }
            ],
            variant: [
                { name: 'Table + 4 chairs', price: 0, seats: 4 },
                { name: 'Table + 6 chairs', price: 18500, seats: 6 },
                { name: 'Table + 8 chairs', price: 34000, seats: 8 }
            ],
            style: 'Rustic trestle',
            kind: 'dining set',
            designVariant: 'Ladder-back chairs'
        }
    }),

    batchProduct({
        slug: 'walnut-nightstand',
        productName: 'Solid Walnut Nightstand',
        productPrice: 9500,
        category: 'nightstand',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural walnut', value: '#6B4226' },
            { name: 'Dark walnut', value: '#4A2E1C' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 42 / 30.48, length: 38 / 30.48, height: 60 / 30.48,
        desc: 'A compact solid walnut nightstand with a modesty rail, one open shelf and a soft-close drawer. The tapered legs keep it light on the floor, and the shallow top leaves room for a lamp, book or glass without crowding the bed.',
        details: {
            weight: 18,
            wood: {
                species: 'Solid American black walnut',
                construction: [
                    'Solid walnut top, sides and legs',
                    'Dovetailed drawer with plywood bottom',
                    'Open shelf and lower fixed panel',
                    'Solid-wood feet with a small return'
                ]
            },
            size: [
                { name: 'Small · 35 × 35 cm', price: 0, width: 35, depth: 35, height: 55, weight: 14 },
                { name: 'Standard · 42 × 38 cm', price: 1500, width: 42, depth: 38, height: 60, weight: 18 },
                { name: 'Large · 50 × 42 cm', price: 4500, width: 50, depth: 42, height: 70, weight: 26 }
            ],
            variant: [
                { name: 'Single drawer', price: 0 },
                { name: 'Two-drawer', price: 2500 },
                { name: 'Drawer + door', price: 4500 }
            ],
            style: 'Modern traditional',
            kind: 'nightstand',
            designVariant: 'Tapered legs'
        }
    }),

    batchProduct({
        slug: 'walnut-six-drawer-dresser',
        productName: 'Solid Walnut Six-Drawer Dresser',
        productPrice: 42000,
        category: 'dresser',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural walnut', value: '#6B4226' },
            { name: 'Dark walnut', value: '#4A2E1C' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 140 / 30.48, length: 45 / 30.48, height: 90 / 30.48,
        desc: 'A six-drawer dresser in solid walnut with a clean recessed-panel front and a low, stable profile. The drawers run on lined tracks, the top is deep enough for a tray or folded throws, and the piece stands upright in a bedroom or dressing area.',
        details: {
            weight: 72,
            wood: {
                species: 'Solid American black walnut',
                construction: [
                    'Solid walnut case, top and drawer fronts',
                    'Six full-extension drawers with dovetail boxes',
                    'Recessed-panel doors and a carved crown',
                    'Solid-wood base and adjustable levelers'
                ]
            },
            size: [
                { name: '4-drawer · 110 × 42 cm', price: 0, width: 110, depth: 42, height: 78, weight: 54 },
                { name: '6-drawer · 140 × 45 cm', price: 12000, width: 140, depth: 45, height: 90, weight: 72 },
                { name: '8-drawer · 180 × 48 cm', price: 26000, width: 180, depth: 48, height: 110, weight: 98 }
            ],
            variant: [
                { name: 'Standard front', price: 0 },
                { name: 'Outboard drawers', price: 6000 },
                { name: 'Carved top', price: 12000 }
            ],
            style: 'Traditional panel',
            kind: 'dresser',
            designVariant: 'Six-drawer stack'
        }
    }),

    batchProduct({
        slug: 'pine-two-door-wardrobe',
        productName: 'Solid Pine Two-Door Wardrobe',
        productPrice: 62000,
        category: 'ward-robe',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural pine', value: '#D9B77E' },
            { name: 'Honey pine', value: '#C99A55' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 100 / 30.48, length: 50 / 30.48, height: 200 / 30.48,
        desc: 'A solid pine wardrobe with two glazed-free panel doors, a hanging rail and a divided interior. The shelves are adjustable, the back is paneled to keep the walls clean, and the matching base stops dust from collecting underneath.',
        details: {
            weight: 95,
            wood: {
                species: 'Solid New Zealand pine',
                construction: [
                    'Solid pine carcass, doors and shelves',
                    'Hanging rail and two adjustable shelves',
                    'Paneled back and plinth base',
                    'Soft-close hinges and wooden handles'
                ]
            },
            size: [
                { name: '2-door · 100 × 50 cm', price: 0, width: 100, depth: 50, height: 200, weight: 95 },
                { name: '4-door · 140 × 55 cm', price: 18000, width: 140, depth: 55, height: 210, weight: 132 },
                { name: '6-door · 180 × 60 cm', price: 36000, width: 180, depth: 60, height: 230, weight: 178 }
            ],
            variant: [
                { name: 'Standard interior', price: 0 },
                { name: 'Pull-out drawers', price: 12000 },
                { name: 'Interior lighting', price: 22000 }
            ],
            style: 'Contemporary classic',
            kind: 'wardrobe',
            designVariant: 'Two-door panel'
        }
    }),

    batchProduct({
        slug: 'acacia-shoe-rack',
        productName: 'Solid Acacia Shoe Rack',
        productPrice: 13000,
        category: 'shoe-rack',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural acacia', value: '#A0693A' },
            { name: 'Dark acacia', value: '#6B4226' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 90 / 30.48, length: 35 / 30.48, height: 80 / 30.48,
        desc: 'A solid acacia shoe rack with three open tiers and a low lip that keeps shoes from sliding off. The slatted design lets air circulate, the open back keeps the corner looking light, and the tiered shape works in an entryway, balcony or mudroom.',
        details: {
            weight: 22,
            wood: {
                species: 'Solid Indonesian acacia',
                construction: [
                    'Solid acacia frame and tiered shelves',
                    'Open slatted back and low front lips',
                    'Interlocking dowels and corner blocks',
                    'Sealed feet for damp floors'
                ]
            },
            size: [
                { name: 'Compact · 70 × 30 cm', price: 0, width: 70, depth: 30, height: 65, weight: 16 },
                { name: 'Standard · 90 × 35 cm', price: 2000, width: 90, depth: 35, height: 80, weight: 22 },
                { name: 'Tall · 110 × 40 cm', price: 6000, width: 110, depth: 40, height: 110, weight: 32 }
            ],
            variant: [
                { name: 'Open cubbies', price: 0 },
                { name: 'Closed doors', price: 4500 },
                { name: 'Bench top', price: 7500 }
            ],
            style: 'Rustic utility',
            kind: 'shoe rack',
            designVariant: 'Three-tier open'
        }
    }),

    batchProduct({
        slug: 'teak-backless-bench',
        productName: 'Solid Teak Backless Bench',
        productPrice: 14000,
        category: 'bench',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural teak', value: '#A8743F' },
            { name: 'Honey teak', value: '#B5742F' },
            { name: 'Smoked teak', value: '#6A4527' }
        ],
        width: 90 / 30.48, length: 35 / 30.48, height: 45 / 30.48,
        desc: 'A solid teak bench with a flat plank seat, a lower stretcher and four turned legs. It is built for outdoor use, with a slightly crowned seat and drainage-friendly end grain, so it works on a porch, in a garden or at the foot of a bed.',
        details: {
            weight: 25,
            wood: {
                species: 'Solid Myanmar teak',
                construction: [
                    'Solid teak seat planks and legs',
                    'Lower stretcher and side braces',
                    'Oil-finished end grain to limit water absorption',
                    'Stainless-steel fasteners'
                ]
            },
            size: [
                { name: '2-seater · 90 × 35 cm', price: 0, width: 90, depth: 35, height: 45, weight: 21 },
                { name: '3-seater · 120 × 35 cm', price: 4500, width: 120, depth: 35, height: 45, weight: 27 },
                { name: '4-seater · 150 × 38 cm', price: 9000, width: 150, depth: 38, height: 48, weight: 35 }
            ],
            variant: [
                { name: 'Backless', price: 0 },
                { name: 'With back', price: 8000 },
                { name: 'Storage bench', price: 14000 }
            ],
            style: 'Outdoor modern',
            kind: 'bench',
            designVariant: 'Backless plank seat'
        }
    }),

    batchProduct({
        slug: 'oak-paneled-door',
        productName: 'Solid Oak Paneled Door',
        productPrice: 28000,
        category: 'doors',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural oak', value: '#C8955C' },
            { name: 'Golden oak', value: '#B5742F' },
            { name: 'Smoked oak', value: '#5C4033' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 90 / 30.48, length: 4 / 30.48, height: 210 / 30.48,
        desc: 'A solid oak paneled door with raised field panels, a stile-and-rail frame and a matching casing available separately. The door is built to be hung or used as a room divider, and the simple profile suits both traditional and contemporary interiors.',
        details: {
            weight: 18,
            wood: {
                species: 'Solid American white oak',
                construction: [
                    'Solid oak stiles, rails and raised panels',
                    'Tenon-and-mortise frame with glued battens',
                    'Sealed edges and a sanded finish',
                    'Matching casing and hardware available'
                ]
            },
            size: [
                { name: 'Single · 90 × 210 cm', price: 0, width: 90, depth: 4, height: 210, weight: 18 },
                { name: 'Pair · 180 × 210 cm', price: 22000, width: 180, depth: 6, height: 210, weight: 34 },
                { name: 'Tall · 120 × 240 cm', price: 35000, width: 120, depth: 5, height: 240, weight: 44 }
            ],
            variant: [
                { name: 'Flush panels', price: 0 },
                { name: 'Raised panels', price: 6000 },
                { name: 'Barn door + track', price: 18000 }
            ],
            style: 'Traditional panel',
            kind: 'door',
            designVariant: 'Four-panel door'
        }
    }),

    batchProduct({
        slug: 'walnut-tv-console',
        productName: 'Solid Walnut TV Console',
        productPrice: 34000,
        category: 'tv-console',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural walnut', value: '#6B4226' },
            { name: 'Dark walnut', value: '#4A2E1C' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 180 / 30.48, length: 40 / 30.48, height: 50 / 30.48,
        desc: 'A solid walnut TV console with a low, stable profile, a cable cutout and a mix of open shelves and closed doors. The top is deep enough for a soundbar, the doors hide the router and cables, and the tapered legs keep the piece light underfoot.',
        details: {
            weight: 55,
            wood: {
                species: 'Solid American black walnut',
                construction: [
                    'Solid walnut top, sides and legs',
                    'Open shelves with a fixed divider',
                    'Two closed doors with soft-close hinges',
                    'Cable cutouts and adjustable levelers'
                ]
            },
            size: [
                { name: 'Compact · 140 × 38 cm', price: 0, width: 140, depth: 38, height: 48, weight: 42 },
                { name: 'Standard · 180 × 40 cm', price: 4500, width: 180, depth: 40, height: 50, weight: 55 },
                { name: 'Large · 220 × 45 cm', price: 12000, width: 220, depth: 45, height: 60, weight: 76 }
            ],
            variant: [
                { name: 'Open shelves', price: 0 },
                { name: 'Closed doors', price: 7000 },
                { name: 'Cable management', price: 12000 }
            ],
            style: 'Modern media',
            kind: 'TV console',
            designVariant: 'Open-and-closed mix'
        }
    }),

    batchProduct({
        slug: 'teak-carved-settee',
        productName: 'Solid Teak Carved Settee',
        productPrice: 19000,
        category: 'bench',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural teak', value: '#A8743F' },
            { name: 'Honey teak', value: '#B5742F' },
            { name: 'Smoked teak', value: '#6A4527' }
        ],
        width: 140 / 30.48, length: 70 / 30.48, height: 80 / 30.48,
        desc: 'A solid teak settee with a flat plank seat, a high carved back and turned arm posts. The shallow cushions are optional, so the piece can sit as a bench or be outfitted with the included removable seat pads; the carved panels are the focal point in a porch or living room.',
        details: {
            weight: 65,
            wood: {
                species: 'Solid Myanmar teak',
                construction: [
                    'Solid teak seat, back and arm posts',
                    'Carved floral panels on the back',
                    'Lower stretcher and side rails',
                    'Oil-finished end grain and stainless fasteners'
                ]
            },
            size: [
                { name: 'Loveseat · 120 × 70 cm', price: 0, width: 120, depth: 70, height: 80, weight: 54 },
                { name: '2-seater · 140 × 70 cm', price: 6000, width: 140, depth: 70, height: 80, weight: 65 },
                { name: '3-seater · 180 × 75 cm', price: 15000, width: 180, depth: 75, height: 85, weight: 84 }
            ],
            variant: [
                { name: 'Backless bench', price: 0 },
                { name: 'Carved back', price: 8000 },
                { name: 'Storage base', price: 14000 }
            ],
            style: 'Rustic carved',
            kind: 'settee',
            designVariant: 'Carved floral back'
        }
    })
]

export const WOOD_BATCH_V2 = [
    batchProduct({
        slug: 'walnut-platform-bed',
        productName: 'Solid Walnut Platform Bed',
        productPrice: 32500,
        category: 'bed',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural walnut', value: '#6B4226' },
            { name: 'Dark walnut', value: '#4A2E1C' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 150 / 30.48, length: 200 / 30.48, height: 45 / 30.48,
        desc: 'A solid walnut platform bed with a low, clean profile and a slatted base that needs no box spring. The headboard and footboard are solid panels with a recessed centre, the side rails are joined with mortise-and-tenon joints, and the piece stands on a plinth with wooden glides. Order it as a single, double or king, with or without the optional under-bed drawers.',
        details: {
            weight: 95,
            wood: {
                species: 'Solid American black walnut',
                construction: [
                    'Solid walnut headboard, footboard and side rails',
                    'Slatted platform base with a removable mattress lip',
                    'Mortise-and-tenon frame and concealed steel fasteners',
                    'Solid-wood plinth and glides'
                ]
            },
            size: [
                { name: 'Single · 100 × 190 cm', price: 0, width: 100, depth: 190, height: 45, weight: 62 },
                { name: 'Double · 140 × 200 cm', price: 6500, width: 140, depth: 200, height: 45, weight: 88 },
                { name: 'King · 180 × 210 cm', price: 18000, width: 180, depth: 210, height: 50, weight: 112 }
            ],
            variant: [
                { name: 'Platform base only', price: 0 },
                { name: 'With headboard and footboard', price: 9000 },
                { name: 'With under-bed drawers', price: 14000 }
            ],
            style: 'Modern rustic',
            kind: 'Platform bed',
            designVariant: 'Slatted base'
        },
        views: {
            front: '/products/wood-batch/walnut-platform-bed-front.webp',
            back: '/products/wood-batch/walnut-platform-bed-back.webp',
            side: '/products/wood-batch/walnut-platform-bed-side.webp',
            detail: '/products/wood-batch/walnut-platform-bed-detail.webp'
        }
    }),

    batchProduct({
        slug: 'walnut-coffee-table',
        productName: 'Solid Walnut Coffee Table',
        productPrice: 16500,
        category: 'coffee-table',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural walnut', value: '#6B4226' },
            { name: 'Dark walnut', value: '#4A2E1C' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 120 / 30.48, length: 60 / 30.48, height: 43 / 30.48,
        desc: 'A solid walnut coffee table with a thick, breadboard-ended top, four tapered legs and a shallow lower shelf. The top is joined to the base with mortise-and-tenon joints and a wedged through-tenon at each corner, so it stays flat as the wood moves. The lower shelf is optional and keeps magazines or throws off the floor.',
        details: {
            weight: 32,
            wood: {
                species: 'Solid American black walnut',
                construction: [
                    'Solid walnut top with breadboard ends',
                    'Tapered legs and a fixed lower shelf',
                    'Mortise-and-tenon joints and wedged corner tenons',
                    'Solid-wood feet with felt pads'
                ]
            },
            size: [
                { name: 'Small · 100 × 50 cm', price: 0, width: 100, depth: 50, height: 42, weight: 22 },
                { name: 'Standard · 120 × 60 cm', price: 2500, width: 120, depth: 60, height: 43, weight: 32 },
                { name: 'Large · 140 × 70 cm', price: 6500, width: 140, depth: 70, height: 45, weight: 44 }
            ],
            variant: [
                { name: 'No lower shelf', price: 0 },
                { name: 'With lower shelf', price: 4500 },
                { name: 'Cable notch', price: 1200 }
            ],
            style: 'Modern minimal',
            kind: 'Coffee table',
            designVariant: 'Breadboard top'
        },
        views: {
            front: '/products/wood-batch/walnut-coffee-table-front.webp',
            back: '/products/wood-batch/walnut-coffee-table-back.webp',
            side: '/products/wood-batch/walnut-coffee-table-side.webp',
            top: '/products/wood-batch/walnut-coffee-table-top.webp',
            detail: '/products/wood-batch/walnut-coffee-table-detail.webp'
        }
    }),

    batchProduct({
        slug: 'pine-writing-desk',
        productName: 'Solid Pine Writing Desk',
        productPrice: 18500,
        category: 'desk',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural pine', value: '#D9B77E' },
            { name: 'Honey pine', value: '#C99A55' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 120 / 30.48, length: 60 / 30.48, height: 75 / 30.48,
        desc: 'A solid pine writing desk with a thick top, a single pull-out drawer, a modesty panel and a shallow cable cutout. The top is breadboard-ended to resist warping, the drawer is dovetailed with a pine bottom, and the legs are tapered for a light look. It is sized for a laptop, books and a lamp without crowding the room.',
        details: {
            weight: 38,
            wood: {
                species: 'Solid Philippine pine',
                construction: [
                    'Solid pine top with breadboard ends',
                    'Dovetailed drawer with a pine bottom',
                    'Modesty panel and a shallow cable cutout',
                    'Tapered legs and adjustable levelers'
                ]
            },
            size: [
                { name: 'Compact · 100 × 50 cm', price: 0, width: 100, depth: 50, height: 74, weight: 28 },
                { name: 'Standard · 120 × 60 cm', price: 2800, width: 120, depth: 60, height: 75, weight: 38 },
                { name: 'Wide · 140 × 70 cm', price: 6200, width: 140, depth: 70, height: 76, weight: 50 }
            ],
            variant: [
                { name: 'Drawer and modesty panel', price: 0 },
                { name: 'Drawer only', price: 2200 },
                { name: 'Open back', price: 3500 }
            ],
            style: 'Scandinavian',
            kind: 'Writing desk',
            designVariant: 'Single drawer'
        },
        views: {
            front: '/products/wood-batch/pine-writing-desk-front.webp',
            back: '/products/wood-batch/pine-writing-desk-back.webp',
            top: '/products/wood-batch/pine-writing-desk-top.webp',
            detail: '/products/wood-batch/pine-writing-desk-detail.webp'
        }
    }),

    batchProduct({
        slug: 'acacia-three-tier-shelf',
        productName: 'Solid Acacia Three-Tier Wall Shelf',
        productPrice: 7200,
        category: 'shelf',
        subcategory: ['new arrival'],
        colors: [
            { name: 'Natural acacia', value: '#A0693A' },
            { name: 'Dark acacia', value: '#6B4226' },
            { name: 'Whitewash', value: '#EDE6DA' }
        ],
        width: 90 / 30.48, length: 22 / 30.48, height: 90 / 30.48,
        desc: 'A solid acacia three-tier wall shelf with a vertical back panel and three deep shelves. The shelves are fixed to the back panel, the panel is held on the wall by two wooden cleats, and the front edges are rounded and sanded. It is sized for books, plants and display pieces, with deep enough shelves for art books or small potted plants.',
        details: {
            weight: 16,
            wood: {
                species: 'Solid Philippine acacia',
                construction: [
                    'Three solid acacia shelves and a vertical back panel',
                    'Rounded, hand-sanded front edges',
                    'Two wooden wall cleats and stainless screws',
                    'Fixed shelves, no adjustable holes'
                ]
            },
            size: [
                { name: 'Three-tier · 80 × 20 × 80 cm', price: 0, width: 80, depth: 20, height: 80, weight: 12 },
                { name: 'Standard · 90 × 22 × 90 cm', price: 2800, width: 90, depth: 22, height: 90, weight: 16 },
                { name: 'Five-tier · 110 × 25 × 130 cm', price: 6800, width: 110, depth: 25, height: 130, weight: 34 }
            ],
            variant: [
                { name: 'Three tiers, open back', price: 0 },
                { name: 'Three tiers, back panel', price: 2800 },
                { name: 'Five tiers, back panel', price: 7500 }
            ],
            style: 'Minimalist',
            kind: 'Wall shelf',
            designVariant: 'Three-tier vertical panel'
        },
        views: {
            front: '/products/wood-batch/acacia-three-tier-shelf-front.webp',
            back: '/products/wood-batch/acacia-three-tier-shelf-back.webp',
            side: '/products/wood-batch/acacia-three-tier-shelf-side.webp',
            top: '/products/wood-batch/acacia-three-tier-shelf-top.webp',
            detail: '/products/wood-batch/acacia-three-tier-shelf-detail.webp'
        }
    })
]