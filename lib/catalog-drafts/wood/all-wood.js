import { buildWoodProduct } from './build-wood-product.js'

// 100% wood drafts: one per category. Every part is wood: wooden joints, pegs, wedges,
// knobs, hinges and runners. No metal, glass, fabric, cushions, rattan or screws, and the
// variants are wood-only too. Same staged shape as the other wood drafts: unpublished,
// no photos, placeholder prices, not registered in lib/seed.js or ../wood-live.js yet.
// Joinery ideas: pegged mortise-and-tenon, dovetails, sliding dovetails, wedged
// through-tenons, wooden knuckle/pivot hinges, Filipino heritage forms in local hardwoods.

const ALL_WOOD = [
    ['sofa', {
        name: 'Narra Heritage Wooden Sala Bench', style: 'Filipino heritage', kind: 'Wooden sofa',
        designVariant: 'Solid seat with carved backrest and scrolled arms',
        description: 'A three-seat narra sala bench with a solid contoured seat, carved backrest and scrolled arms, built without cushions or metal.',
        woodSpecies: 'Narra', joinery: 'Pegged mortise-and-tenon frame, contoured seat in tongue-and-groove boards',
        frame: 'Solid narra frame, seat and backrest', hardware: 'None: wooden pegs only',
        sizes: [['180 x 65 x 90 cm', 180, 65, 90, 42, 0], ['200 x 65 x 90 cm', 200, 65, 90, 48, 4500]],
        variants: [['Plain backrest', 0], ['Hand-carved backrest', 6500]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }],
    ['bed', {
        name: 'Narra Pegged Four-Poster Bed', style: 'Filipino heritage', kind: 'Four-poster bed',
        designVariant: 'Turned posts with pegged rails and wooden slats',
        description: 'A narra four-poster bed held together with drawbored wooden pegs, on solid wooden slats; no bolts or metal brackets.',
        woodSpecies: 'Narra', joinery: 'Drawbored pegged mortise-and-tenon rails, slats in dovetail housings',
        frame: 'Solid narra posts, rails, headboard and slats', hardware: 'None: wooden pegs and wedges',
        sizes: [['Queen 160 x 200 cm', 175, 215, 210, 95, 0], ['King 180 x 200 cm', 195, 215, 210, 108, 9000]],
        variants: [['Plain turned posts', 0], ['Carved posts and headboard', 14000]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }],
    ['nightstand', {
        name: 'Mahogany Dovetail Nightstand', style: 'Classic traditional', kind: 'Nightstand',
        designVariant: 'One dovetailed drawer over an open shelf',
        description: 'A mahogany nightstand with a hand-dovetailed drawer on wooden runners and a turned wooden knob.',
        woodSpecies: 'Philippine mahogany (tanguile)', joinery: 'Dovetailed drawer, mortise-and-tenon legs, sliding-dovetail shelf',
        frame: 'Solid mahogany case on wooden drawer runners', hardware: 'None: turned wooden knob',
        sizes: [['50 x 40 x 60 cm', 50, 40, 60, 12, 0]],
        variants: [['Open shelf', 0], ['Second drawer', 1800]],
        stains: ['Natural Mahogany', 'Walnut'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Mahogany', '#7A3B26'], ['Dark walnut', '#4E3021']]
    }],
    ['dresser', {
        name: 'Mahogany Six-Drawer Dovetail Dresser', style: 'Classic traditional', kind: 'Dresser',
        designVariant: 'Six dovetailed drawers with carved wooden pulls',
        description: 'A six-drawer mahogany dresser with hand-cut dovetails, wooden runners and carved wooden pulls; no metal slides or handles.',
        woodSpecies: 'Philippine mahogany (tanguile)', joinery: 'Through and half-blind dovetails, frame-and-panel back',
        frame: 'Solid mahogany case, drawers and runners', hardware: 'None: carved wooden pulls',
        sizes: [['120 x 50 x 85 cm', 120, 50, 85, 55, 0], ['150 x 50 x 85 cm', 150, 50, 85, 66, 6000]],
        variants: [['Plain drawer fronts', 0], ['Carved drawer fronts', 7500]],
        stains: ['Natural Mahogany', 'Walnut'], finishes: ['Hand-rubbed oil', 'French polish'],
        colors: [['Mahogany', '#7A3B26'], ['Dark walnut', '#4E3021']]
    }],
    ['ward-robe', {
        name: 'Narra Aparador with Wooden Hinges', style: 'Filipino heritage', kind: 'Armoire',
        designVariant: 'Two panel doors on wooden knuckle hinges',
        description: 'A narra aparador (armoire) with frame-and-panel doors on wooden knuckle hinges, a wooden turn-latch and a wooden hanging rod.',
        woodSpecies: 'Narra', joinery: 'Frame-and-panel doors, pegged mortise-and-tenon carcass, wooden knuckle hinges',
        frame: 'Solid narra carcass, doors, shelves and hanging rod', hardware: 'None: wooden hinges, turn-latch and knobs',
        sizes: [['100 x 55 x 190 cm', 100, 55, 190, 85, 0], ['140 x 55 x 190 cm', 140, 55, 190, 110, 12000]],
        variants: [['Plain panels', 0], ['Carved panels', 15000]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }],
    ['shoe-rack', {
        name: 'Acacia Wedged Shoe Rack', style: 'Minimalist', kind: 'Shoe rack',
        designVariant: 'Slatted shelves held by wedged through-tenons',
        description: 'An acacia shoe rack that comes apart for delivery: slatted shelves lock into the sides with wooden wedges.',
        woodSpecies: 'Acacia', joinery: 'Wedged through-tenons (knock-down), dowelled slats',
        frame: 'Solid acacia sides and slatted shelves', hardware: 'None: wooden wedges',
        sizes: [['3 tiers, 80 x 32 x 60 cm', 80, 32, 60, 9, 0], ['4 tiers, 80 x 32 x 80 cm', 80, 32, 80, 12, 900]],
        variants: [['Open slatted shelves', 0], ['With bench top', 1200]],
        stains: ['Natural Acacia', 'Dark Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Honey acacia', '#A8743E'], ['Dark acacia', '#5A3A24']]
    }],
    ['shelf', {
        name: 'Gmelina Sliding-Dovetail Bookcase', style: 'Modern rustic', kind: 'Bookcase',
        designVariant: 'Open bookcase with shelves in sliding dovetails',
        description: 'An open gmelina bookcase whose shelves slide into dovetail housings, so it needs no screws, pins or brackets.',
        woodSpecies: 'Gmelina (yemane)', joinery: 'Sliding dovetail shelves, pegged top and base',
        frame: 'Solid gmelina sides, shelves and back slats', hardware: 'None: wooden pegs',
        sizes: [['80 x 30 x 180 cm', 80, 30, 180, 32, 0], ['100 x 30 x 180 cm', 100, 30, 180, 38, 2500]],
        variants: [['Open back', 0], ['Tongue-and-groove back', 2200]],
        stains: ['Natural', 'Walnut'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Light gmelina', '#D2AE7A'], ['Walnut', '#5A3A24']]
    }],
    ['tv-console', {
        name: 'Acacia Frame-and-Panel TV Console', style: 'Japandi', kind: 'TV console',
        designVariant: 'Two sliding wooden doors over an open shelf',
        description: 'A low acacia TV console with wooden doors that slide in grooves and a cable cut-out; no metal tracks or handles.',
        woodSpecies: 'Acacia', joinery: 'Dovetailed carcass, doors running in wooden grooves, finger-pull cut-outs',
        frame: 'Solid acacia carcass and sliding doors', hardware: 'None: finger-pull cut-outs',
        sizes: [['150 x 40 x 50 cm', 150, 40, 50, 30, 0], ['180 x 40 x 50 cm', 180, 40, 50, 36, 2800]],
        variants: [['Plain doors', 0], ['Slatted doors', 2000]],
        stains: ['Natural Acacia', 'Smoked Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Honey acacia', '#A8743E'], ['Smoked', '#4E3B2C']]
    }],
    ['table-and-chair', {
        name: 'Molave Pegged Table and Chair Set', style: 'Filipino heritage', kind: 'Table and chair set',
        designVariant: 'Pegged table with four solid-seat chairs',
        description: 'A molave table with four solid-seat chairs, all joined with pegged mortise-and-tenons; no screws, glue blocks or metal brackets.',
        woodSpecies: 'Molave', joinery: 'Pegged mortise-and-tenon, bridle-jointed chair backs',
        frame: 'Solid molave table and chairs with wooden seats', hardware: 'None: wooden pegs',
        sizes: [['Table 120 x 75 cm + 4 chairs', 120, 75, 76, 60, 0], ['Table 150 x 85 cm + 6 chairs', 150, 85, 76, 85, 9500]],
        variants: [['Slatted chair backs', 0], ['Carved chair backs', 6000]],
        stains: ['Natural Molave', 'Dark Molave'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Molave gold', '#A88449'], ['Dark molave', '#5C4126']]
    }],
    ['dining-room-sets', {
        name: 'Narra Refectory Dining Set', style: 'Filipino heritage', kind: 'Dining set',
        designVariant: 'Refectory table with stretcher and two benches',
        description: 'A long narra refectory table with a wedged stretcher and two matching benches; every joint is wooden and the table comes apart for moving.',
        woodSpecies: 'Narra', joinery: 'Wedged through-tenon stretcher, breadboard ends pinned with pegs',
        frame: 'Solid narra top, trestles and benches', hardware: 'None: wooden wedges and pegs',
        sizes: [['Table 200 x 90 cm + 2 benches', 200, 90, 76, 120, 0], ['Table 240 x 95 cm + 2 benches', 240, 95, 76, 145, 15000]],
        variants: [['Two benches', 0], ['One bench and four solid-seat chairs', 12000]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }],
    ['buffet-and-sideboard', {
        name: 'Mahogany Altar-Style Sideboard', style: 'Filipino heritage', kind: 'Sideboard',
        designVariant: 'Paneled doors and drawers, altar-cabinet form',
        description: 'A mahogany sideboard in the form of a Filipino altar cabinet, with dovetailed drawers, wooden hinges and carved wooden pulls.',
        woodSpecies: 'Philippine mahogany (tanguile)', joinery: 'Frame-and-panel doors on wooden knuckle hinges, dovetailed drawers',
        frame: 'Solid mahogany carcass, doors and drawers', hardware: 'None: wooden hinges, turn-latch and pulls',
        sizes: [['150 x 45 x 85 cm', 150, 45, 85, 62, 0], ['180 x 45 x 85 cm', 180, 45, 85, 74, 7000]],
        variants: [['Plain panels', 0], ['Carved panels', 9000]],
        stains: ['Natural Mahogany', 'Walnut'], finishes: ['Hand-rubbed oil', 'French polish'],
        colors: [['Mahogany', '#7A3B26'], ['Dark walnut', '#4E3021']]
    }],
    ['coffee-table', {
        name: 'Narra Tenon Coffee Table', style: 'Modern minimalist', kind: 'Coffee table',
        designVariant: 'Slot-together frame with wedged tenons',
        description: 'A narra coffee table whose legs and rails slot together and lock with wooden wedges; no screws or bolts, and it comes apart flat.',
        woodSpecies: 'Narra', joinery: 'Wedged through-tenons, slot-together cross rails',
        frame: 'Solid narra top, legs and rails', hardware: 'None: wooden wedges',
        sizes: [['100 x 60 x 40 cm', 100, 60, 40, 20, 0], ['120 x 70 x 40 cm', 120, 70, 40, 26, 2800]],
        variants: [['Plank top', 0], ['One-piece slab top', 8000]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }],
    ['desk', {
        name: 'Acacia Knock-Down Writing Desk', style: 'Japandi', kind: 'Desk',
        designVariant: 'Trestle desk with one dovetailed drawer',
        description: 'An acacia trestle desk held by wedged through-tenons, with a dovetailed drawer on wooden runners; it comes apart for delivery.',
        woodSpecies: 'Acacia', joinery: 'Wedged through-tenon trestles, dovetailed drawer',
        frame: 'Solid acacia top, trestles and drawer', hardware: 'None: wooden wedges and knob',
        sizes: [['120 x 60 x 75 cm', 120, 60, 75, 28, 0], ['140 x 65 x 75 cm', 140, 65, 75, 33, 2500]],
        variants: [['One drawer', 0], ['Two drawers', 2200]],
        stains: ['Natural Acacia', 'Smoked Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Honey acacia', '#A8743E'], ['Smoked', '#4E3B2C']]
    }],
    ['bench', {
        name: 'Molave Wedged Trestle Bench', style: 'Rustic farmhouse', kind: 'Bench',
        designVariant: 'Plank seat on wedged trestle legs',
        description: 'A thick molave plank bench on trestle legs locked with wooden wedges; no cushion, no screws, and it comes apart flat.',
        woodSpecies: 'Molave', joinery: 'Wedged through-tenons, sliding-dovetail battens under the seat',
        frame: 'Solid molave seat and trestles', hardware: 'None: wooden wedges',
        sizes: [['120 x 35 x 45 cm', 120, 35, 45, 16, 0], ['160 x 35 x 45 cm', 160, 35, 45, 21, 1800]],
        variants: [['Backless', 0], ['With slatted backrest', 2500]],
        stains: ['Natural Molave', 'Dark Molave'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Molave gold', '#A88449'], ['Dark molave', '#5C4126']]
    }],
    ['doors', {
        name: 'Narra Pivot Frame-and-Panel Door', style: 'Filipino heritage', kind: 'Interior door',
        designVariant: 'Four raised panels on wooden pivot pins',
        description: 'A narra frame-and-panel door that turns on wooden pivot pins top and bottom, with a wooden latch; no metal hinges or handles.',
        woodSpecies: 'Narra', joinery: 'Pegged mortise-and-tenon frame, floating raised panels, wooden pivot pins',
        frame: 'Solid narra stiles, rails and panels', hardware: 'None: wooden pivot pins, latch and pull',
        sizes: [['80 x 210 cm', 80, 4, 210, 38, 0], ['90 x 210 cm', 90, 4, 210, 43, 2500]],
        variants: [['Raised panels', 0], ['Carved panels', 8500]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Golden narra', '#B5652B'], ['Deep narra', '#6E3420']]
    }]
]

export const ALL_WOOD_DRAFTS = ALL_WOOD.map(([category, spec]) =>
    ({ ...buildWoodProduct(category, spec), allWood: true }))
