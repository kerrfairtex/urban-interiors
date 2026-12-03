import { buildWoodProduct } from './build-wood-product.js'

export const NIGHTSTAND_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Bedside Table', style: 'Scandinavian', kind: 'Bedside table',
        designVariant: 'One drawer and open shelf',
        description: 'A slim oak bedside table with a single dovetailed drawer and an open shelf below.',
        woodSpecies: 'European oak', joinery: 'Dovetail drawer with mortise-and-tenon legs',
        frame: 'Solid oak carcass with drawer front', hardware: 'Brass pulls',
        sizes: [['Small 45 x 35 x 50 cm', 45, 35, 50, 8, 0], ['Wide 55 x 40 x 55 cm', 55, 40, 55, 11, 900]],
        variants: [['One drawer', 0], ['Two drawers', 1200]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Tapered Nightstand', style: 'Mid-century modern', kind: 'Nightstand',
        designVariant: 'Two drawers on tapered legs',
        description: 'Two walnut drawers on tapered legs with a soft, rounded front edge.',
        woodSpecies: 'American black walnut', joinery: 'Mortise-and-tenon legs with drawer dovetails',
        frame: 'Solid walnut carcass on tapered legs', hardware: 'Recessed finger pulls',
        sizes: [['45 x 40 x 55 cm', 45, 40, 55, 12, 0]],
        variants: [['Two drawers', 0], ['Single drawer', -400]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Crate Nightstand', style: 'Rustic farmhouse', kind: 'Crate nightstand',
        designVariant: 'Open cubby with a crate front',
        description: 'A crate-style pine nightstand with an open cubby and visible saw marks.',
        woodSpecies: 'Reclaimed pine', joinery: 'Butt joints with screws and dowels',
        frame: 'Reclaimed pine crate with open cubby', hardware: 'Black iron pull',
        sizes: [['40 x 35 x 45 cm', 40, 35, 45, 9, 0]],
        variants: [['Open cubby', 0], ['Front door with latch', 900]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Floating Nightstand', style: 'Minimalist', kind: 'Floating nightstand',
        designVariant: 'Wall-mounted with a single drawer',
        description: 'A wall-mounted teak shelf with one hidden drawer and no visible legs.',
        woodSpecies: 'Teak', joinery: 'Screwed and glued carcass, concealed drawer runners',
        frame: 'Teak carcass with floating mount', hardware: 'Concealed wall brackets, soft-close runners',
        sizes: [['40 x 30 x 20 cm', 40, 30, 20, 4, 0], ['50 x 35 x 22 cm', 50, 35, 22, 6, 800]],
        variants: [['Single drawer', 0], ['Open shelf only', -500]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Bedside Cabinet', style: 'Classic traditional', kind: 'Bedside cabinet',
        designVariant: 'Two doors with brass pulls',
        description: 'A mahogany bedside cabinet with paneled doors and polished brass pulls.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame with paneled doors',
        frame: 'Solid mahogany carcass with paneled doors', hardware: 'Polished brass pulls and hinges',
        sizes: [['45 x 40 x 60 cm', 45, 40, 60, 14, 0]],
        variants: [['Two doors', 0], ['Two doors with drawer', 1300]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Round Nightstand', style: 'Japandi', kind: 'Round nightstand',
        designVariant: 'Cylinder form with a slatted shelf',
        description: 'A round ash nightstand with a slatted shelf and a soft, rounded silhouette.',
        woodSpecies: 'Ash', joinery: 'Steam-bent staves with joined base',
        frame: 'Round ash body with slatted shelf', hardware: 'Felt glides',
        sizes: [['Round 40 x 50 cm', 40, 40, 50, 7, 0]],
        variants: [['Slatted shelf', 0], ['Solid shelf', 400]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Nightstand', style: 'Art Deco', kind: 'Nightstand',
        designVariant: 'Geometric fluted drawer front',
        description: 'Ebonized oak with a fluted drawer front and stepped geometric legs.',
        woodSpecies: 'White oak', joinery: 'Dovetail drawer with mortise-and-tenon legs',
        frame: 'Oak carcass with fluted drawer front', hardware: 'Brushed brass fluted pulls',
        sizes: [['45 x 38 x 55 cm', 45, 38, 55, 11, 0]],
        variants: [['Fluted drawer', 1500], ['Plain drawer', 0]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Nightstand with Steel Legs', style: 'Industrial', kind: 'Nightstand',
        designVariant: 'Acacia top on black steel legs',
        description: 'A thick acacia top on a black steel frame for a loft-style bedroom.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel frame to threaded inserts',
        frame: 'Solid acacia top on welded steel frame', hardware: 'Powder-coated steel legs, levelling feet',
        sizes: [['45 x 35 x 50 cm', 45, 35, 50, 10, 0]],
        variants: [['Open shelf', 0], ['Single drawer', 1100]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Nightstand', style: 'Coastal', kind: 'Nightstand',
        designVariant: 'Single drawer with rope pulls',
        description: 'A whitewashed pine nightstand with a single drawer and natural rope pulls.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass, dovetail drawer',
        frame: 'Solid pine carcass', hardware: 'Natural rope pulls',
        sizes: [['45 x 40 x 52 cm', 45, 40, 52, 9, 0]],
        variants: [['Single drawer', 0], ['Single drawer with open shelf', 600]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Shaker Cherry Nightstand', style: 'Shaker', kind: 'Nightstand',
        designVariant: 'Single drawer with wooden knob',
        description: 'A plain cherry nightstand with a single drawer and a turned wooden knob.',
        woodSpecies: 'Cherry', joinery: 'Hand-cut dovetail drawer, pegged frame',
        frame: 'Cherry carcass with plain drawer front', hardware: 'Turned wooden knob',
        sizes: [['42 x 36 x 55 cm', 42, 36, 55, 9, 0]],
        variants: [['Single drawer', 0], ['Single drawer with lower shelf', 700]],
        stains: ['Natural Cherry', 'Dark Cherry'], finishes: ['Oil finish', 'Satin lacquer'],
        colors: [['Cherry', '#8B4A2B'], ['Espresso', '#4A2E22']]
    }
].map((spec) => buildWoodProduct('nightstand', spec))
