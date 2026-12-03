import { buildWoodProduct } from './build-wood-product.js'

export const DESK_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Writing Desk', style: 'Scandinavian', kind: 'Writing desk',
        designVariant: 'Single drawer with tapered legs',
        description: 'A simple oak writing desk with one drawer and tapered legs.',
        woodSpecies: 'European oak', joinery: 'Dovetail drawer, mortise-and-tenon legs',
        frame: 'Solid oak top with drawer', hardware: 'Brass pulls',
        sizes: [['110 x 55 x 75 cm', 110, 55, 75, 30, 0], ['130 x 60 x 75 cm', 130, 60, 75, 38, 2600]],
        variants: [['One drawer', 0], ['Two drawers', 1200]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Desk with Drawers', style: 'Mid-century modern', kind: 'Desk',
        designVariant: 'Three drawers on tapered legs',
        description: 'A walnut desk with three drawers on the right and tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons, drawer dovetails',
        frame: 'Walnut top with drawer pedestal', hardware: 'Recessed finger pulls',
        sizes: [['120 x 60 x 75 cm', 120, 60, 75, 40, 0]],
        variants: [['Three drawers', 0], ['Open cubby and drawers', 1400]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Farmhouse Desk', style: 'Rustic farmhouse', kind: 'Desk',
        designVariant: 'Plank top with open cubby below',
        description: 'A reclaimed pine farmhouse desk with a plank top and an open cubby below.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned plank top, screwed frame',
        frame: 'Reclaimed pine plank top on square legs', hardware: 'Black iron pulls',
        sizes: [['120 x 60 x 76 cm', 120, 60, 76, 44, 0]],
        variants: [['Open cubby', 0], ['Cubby with one drawer', 1100]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Floating Desk', style: 'Minimalist', kind: 'Floating desk',
        designVariant: 'Wall-mounted desk with cable slot',
        description: 'A wall-mounted teak desk with a cable slot and no visible legs.',
        woodSpecies: 'Teak', joinery: 'Screwed carcass, concealed wall cleats',
        frame: 'Teak top on wall cleats', hardware: 'Concealed wall cleats',
        sizes: [['120 x 55 x 4 cm', 120, 55, 4, 14, 0], ['140 x 60 x 4 cm', 140, 60, 4, 18, 1600]],
        variants: [['Plain top', 0], ['Top with cable slot', 500]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Secretary Desk', style: 'Classic traditional', kind: 'Secretary desk',
        designVariant: 'Drop-front writing surface with pigeonholes',
        description: 'A mahogany secretary desk with a drop front and a pigeonhole interior.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon, dovetail drawers',
        frame: 'Solid mahogany carcass with drop front', hardware: 'Brass lock and pulls',
        sizes: [['90 x 50 x 150 cm', 90, 50, 150, 64, 0]],
        variants: [['Pigeonhole interior', 0], ['Glazed upper cabinet', 4200]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Study Desk', style: 'Japandi', kind: 'Desk',
        designVariant: 'Slim desk with slatted under-shelf',
        description: 'A slim ash study desk with a slatted under-shelf for books and baskets.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash top on slatted under-shelf', hardware: 'Felt glides',
        sizes: [['120 x 50 x 74 cm', 120, 50, 74, 32, 0]],
        variants: [['Slatted under-shelf', 0], ['Under-shelf with drawer', 900]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Vanity Desk', style: 'Art Deco', kind: 'Vanity desk',
        designVariant: 'Curved front with fluted drawers',
        description: 'An ebonized oak vanity desk with a curved front and fluted drawers.',
        woodSpecies: 'White oak', joinery: 'Dovetail drawers, mortise-and-tenon carcass',
        frame: 'Oak carcass with curved front', hardware: 'Brushed brass pulls',
        sizes: [['110 x 52 x 76 cm', 110, 52, 76, 42, 0]],
        variants: [['Three fluted drawers', 0], ['Two drawers and centre niche', 1500]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Computer Desk with Steel Frame', style: 'Industrial', kind: 'Computer desk',
        designVariant: 'Acacia top on black steel frame with shelf',
        description: 'A thick acacia desk top on a black steel frame with a lower shelf.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel frame, screwed top',
        frame: 'Acacia top on steel frame with shelf', hardware: 'Black steel bolts',
        sizes: [['130 x 65 x 75 cm', 130, 65, 75, 46, 0]],
        variants: [['Lower shelf', 0], ['Cable tray and shelf', 800]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Corner Desk', style: 'Coastal', kind: 'Corner desk',
        designVariant: 'L-shaped corner desk with open shelves',
        description: 'A whitewashed pine corner desk with open shelves on the return.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw frame',
        frame: 'Solid pine L-shaped top on frame', hardware: 'Nickel knob pulls',
        sizes: [['140 x 140 x 75 cm', 140, 140, 75, 52, 0]],
        variants: [['Open shelves', 0], ['Drawers on return', 1700]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Drop-Front Writing Desk', style: 'Traditional', kind: 'Writing desk',
        designVariant: 'Drop front with carved pulls',
        description: 'A narra writing desk with a drop front and carved pulls.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon, pegged frame',
        frame: 'Narra carcass with drop front', hardware: 'Carved narra pulls',
        sizes: [['100 x 55 x 110 cm', 100, 55, 110, 50, 0]],
        variants: [['Drop front and drawers', 0], ['Drop front with glass shelf', 1600]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('desk', spec))
