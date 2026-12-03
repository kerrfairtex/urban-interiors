import { buildWoodProduct } from './build-wood-product.js'

export const WARDROBE_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Sliding-Door Wardrobe', style: 'Scandinavian', kind: 'Wardrobe',
        designVariant: 'Two sliding doors with internal drawers',
        description: 'A light oak wardrobe with two sliding doors and internal drawers.',
        woodSpecies: 'European oak', joinery: 'Dowelled carcass, dovetail drawers',
        frame: 'Oak carcass with plywood back', hardware: 'Top-hung sliding door track',
        sizes: [['120 x 60 x 200 cm', 120, 60, 200, 85, 0], ['150 x 60 x 200 cm', 150, 60, 200, 105, 6500]],
        variants: [['Hanging rail and shelves', 0], ['Hanging rail and drawers', 1800]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Two-Door Armoire', style: 'Mid-century modern', kind: 'Armoire',
        designVariant: 'Two hinged doors on tapered legs',
        description: 'A walnut armoire on tapered legs with two hinged doors and a single hanging bay.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and mortise-and-tenon legs',
        frame: 'Walnut carcass on tapered legs', hardware: 'Brass-tone door pulls',
        sizes: [['100 x 55 x 190 cm', 100, 55, 190, 74, 0]],
        variants: [['Hanging rail', 0], ['Hanging rail with drawers', 1600]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Hanging Armoire', style: 'Rustic farmhouse', kind: 'Armoire',
        designVariant: 'Plank doors with a long hanging rail',
        description: 'A tall reclaimed pine armoire with plank doors and a long hanging rail.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned carcass, screwed plank doors',
        frame: 'Plank carcass with cleat-backed doors', hardware: 'Black strap hinges, iron latch',
        sizes: [['100 x 55 x 195 cm', 100, 55, 195, 88, 0]],
        variants: [['Hanging rail', 0], ['Hanging rail and shelf', 900]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Open Wardrobe', style: 'Minimalist', kind: 'Open wardrobe',
        designVariant: 'Open bays with a fold-down rail',
        description: 'An open teak wardrobe with a fold-down rail and shelves, without doors.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed shelves',
        frame: 'Teak carcass with open bays', hardware: 'Fold-down rail brackets',
        sizes: [['120 x 50 x 180 cm', 120, 50, 180, 70, 0]],
        variants: [['Open bays', 0], ['Two drawers in base', 1900]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Triple-Door Wardrobe', style: 'Classic traditional', kind: 'Wardrobe',
        designVariant: 'Three panel doors with cornice',
        description: 'A tall mahogany wardrobe with three paneled doors and a moulded cornice.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon paneled doors',
        frame: 'Solid mahogany carcass with cornice', hardware: 'Brass butt hinges and knobs',
        sizes: [['150 x 60 x 210 cm', 150, 60, 210, 120, 0], ['180 x 60 x 210 cm', 180, 60, 210, 140, 8200]],
        variants: [['Hanging rail and shelves', 0], ['Hanging rail, shelves and drawers', 2600]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Fluted-Panel Wardrobe', style: 'Japandi', kind: 'Wardrobe',
        designVariant: 'Fluted panel doors with a low plinth',
        description: 'An ash wardrobe with fluted panel doors on a low plinth for a calm bedroom.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints, screwed plinth',
        frame: 'Ash carcass with fluted door panels', hardware: 'Concealed hinges, wood pulls',
        sizes: [['120 x 58 x 195 cm', 120, 58, 195, 82, 0]],
        variants: [['Hanging rail and shelves', 0], ['Hanging rail and drawers', 1700]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Wardrobe', style: 'Art Deco', kind: 'Wardrobe',
        designVariant: 'Two curved doors with brass inlay',
        description: 'Ebonized oak doors with curved edges and fine brass inlay.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with veneered doors',
        frame: 'Oak carcass with curved-edge doors', hardware: 'Brushed brass handles',
        sizes: [['110 x 58 x 200 cm', 110, 58, 200, 96, 0]],
        variants: [['Hanging rail and shelves', 0], ['Hanging rail, shelves and mirror door', 4500]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Wardrobe with Black Handles', style: 'Industrial', kind: 'Wardrobe',
        designVariant: 'Two plank doors with black steel handles',
        description: 'Thick acacia plank doors with black steel handles for a loft bedroom.',
        woodSpecies: 'Solid acacia', joinery: 'Pinned carcass, bolted steel corners',
        frame: 'Solid acacia carcass with steel corners', hardware: 'Black steel handles and hinges',
        sizes: [['110 x 55 x 190 cm', 110, 55, 190, 90, 0]],
        variants: [['Hanging rail and shelves', 0], ['Hanging rail and drawers', 1500]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Shaker Cherry Armoire', style: 'Shaker', kind: 'Armoire',
        designVariant: 'Two plain panel doors with a pegged frame',
        description: 'A plain cherry armoire with two panel doors and visible pegged joints.',
        woodSpecies: 'Cherry', joinery: 'Pegged mortise-and-tenon frame',
        frame: 'Cherry carcass with plain panel doors', hardware: 'Wooden knob pulls',
        sizes: [['105 x 55 x 190 cm', 105, 55, 190, 86, 0]],
        variants: [['Hanging rail and shelf', 0], ['Hanging rail and drawers', 1400]],
        stains: ['Natural Cherry', 'Dark Cherry'], finishes: ['Oil finish', 'Satin lacquer'],
        colors: [['Cherry', '#8B4A2B'], ['Espresso', '#4A2E22']]
    },
    {
        name: 'Gmelina Four-Door Wardrobe', style: 'Modern', kind: 'Wardrobe',
        designVariant: 'Four flat doors with a hanging bay',
        description: 'A wide gmelina wardrobe with four flat doors and a central hanging bay.',
        woodSpecies: 'Gmelina', joinery: 'Screwed and dowelled carcass',
        frame: 'Gmelina carcass with flat doors', hardware: 'Concealed hinges, bar pulls',
        sizes: [['180 x 55 x 200 cm', 180, 55, 200, 130, 0]],
        variants: [['Hanging bay and shelves', 0], ['Hanging bay and drawers', 2100]],
        stains: ['Natural', 'Dark Brown'], finishes: ['Matte lacquer', 'Oil finish'],
        colors: [['Natural', '#C9A77C'], ['Espresso', '#4A2E22']]
    }
].map((spec) => buildWoodProduct('ward-robe', spec))
