import { buildWoodProduct } from './build-wood-product.js'

export const COFFEE_TABLE_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Round Coffee Table', style: 'Scandinavian', kind: 'Coffee table',
        designVariant: 'Round top on tapered legs',
        description: 'A round oak coffee table with a thick top and four tapered legs.',
        woodSpecies: 'European oak', joinery: 'Mortise-and-tenon legs, screwed apron',
        frame: 'Solid oak top on tapered legs', hardware: 'Felt glides',
        sizes: [['Round 80 cm', 80, 80, 40, 22, 0], ['Round 100 cm', 100, 100, 40, 32, 2400]],
        variants: [['Plain top', 0], ['Top with shelf', 1000]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Coffee Table with Tapered Legs', style: 'Mid-century modern', kind: 'Coffee table',
        designVariant: 'Rectangular top on tapered legs',
        description: 'A rectangular walnut table with a soft-edged top and tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons, mortise-and-tenon legs',
        frame: 'Solid walnut top on tapered legs', hardware: 'Brass-tone glides',
        sizes: [['110 x 60 x 40 cm', 110, 60, 40, 24, 0]],
        variants: [['Plain top', 0], ['Top with drawer', 1500]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Plank Coffee Table', style: 'Rustic farmhouse', kind: 'Coffee table',
        designVariant: 'Plank top with lower shelf',
        description: 'A reclaimed pine coffee table with a plank top and a lower shelf.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned plank top, screwed shelf',
        frame: 'Reclaimed pine plank top on square legs', hardware: 'Black iron brackets',
        sizes: [['120 x 60 x 45 cm', 120, 60, 45, 30, 0]],
        variants: [['Lower shelf', 0], ['Lower shelf with drawer', 1000]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Oval Coffee Table', style: 'Minimalist', kind: 'Coffee table',
        designVariant: 'Oval top on a slim base',
        description: 'An oval teak coffee table on a slim base with no decoration.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed base',
        frame: 'Teak oval top on slim base', hardware: 'Felt glides',
        sizes: [['120 x 70 x 38 cm', 120, 70, 38, 26, 0]],
        variants: [['Plain top', 0], ['Top with raised lip', 600]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Coffee Table with Drawer', style: 'Classic traditional', kind: 'Coffee table',
        designVariant: 'Rectangular table with a single drawer',
        description: 'A mahogany coffee table with a single drawer and turned legs.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon, drawer dovetails',
        frame: 'Solid mahogany top on turned legs', hardware: 'Brass pulls',
        sizes: [['110 x 60 x 45 cm', 110, 60, 45, 32, 0]],
        variants: [['Single drawer', 0], ['Two drawers', 1600]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Low Coffee Table', style: 'Japandi', kind: 'Coffee table',
        designVariant: 'Very low table with rounded corners',
        description: 'A very low ash table with rounded corners for a floor-level seating area.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash top on low frame', hardware: 'Felt glides',
        sizes: [['100 x 60 x 30 cm', 100, 60, 30, 18, 0]],
        variants: [['Plain top', 0], ['Top with lower shelf', 800]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Coffee Table', style: 'Art Deco', kind: 'Coffee table',
        designVariant: 'Fluted edge with stepped legs',
        description: 'An ebonized oak coffee table with a fluted edge and stepped legs.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted edge',
        frame: 'Oak top with fluted edge on stepped legs', hardware: 'Brushed brass feet',
        sizes: [['110 x 65 x 42 cm', 110, 65, 42, 34, 0]],
        variants: [['Plain shelf', 0], ['Shelf with brass tray', 1200]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Coffee Table with Shelf', style: 'Industrial', kind: 'Coffee table',
        designVariant: 'Thick top with steel frame and lower shelf',
        description: 'A thick acacia top on a black steel frame with a lower shelf.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel frame, screwed top',
        frame: 'Acacia top and shelf on steel frame', hardware: 'Black steel bolts',
        sizes: [['110 x 60 x 42 cm', 110, 60, 42, 30, 0]],
        variants: [['Lower shelf', 0], ['No shelf', -400]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Nesting Tables', style: 'Coastal', kind: 'Nesting tables',
        designVariant: 'Set of two nesting tables',
        description: 'Two whitewashed pine tables that nest together and separate when needed.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw frames',
        frame: 'Solid pine tops on square legs', hardware: 'Felt glides',
        sizes: [['Large 70 x 50 x 45 cm', 70, 50, 45, 14, 0]],
        variants: [['Set of two tables', 0], ['Single large table', -1200]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Tray-Top Coffee Table', style: 'Traditional', kind: 'Coffee table',
        designVariant: 'Tray top with raised edge',
        description: 'A narra coffee table with a raised tray top and carved corner posts.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon, pegged posts',
        frame: 'Narra tray top on carved posts', hardware: 'Wooden pegs',
        sizes: [['100 x 60 x 42 cm', 100, 60, 42, 26, 0]],
        variants: [['Tray top', 0], ['Tray top with glass insert', 1800]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('coffee-table', spec))
