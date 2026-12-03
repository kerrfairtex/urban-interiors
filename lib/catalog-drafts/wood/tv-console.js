import { buildWoodProduct } from './build-wood-product.js'

export const TV_CONSOLE_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Low TV Stand with Fluted Doors', style: 'Scandinavian', kind: 'TV stand',
        designVariant: 'Two fluted doors with open shelf',
        description: 'A low oak TV stand with fluted doors and an open shelf for a console.',
        woodSpecies: 'European oak', joinery: 'Dowelled carcass, mortise-and-tenon legs',
        frame: 'Oak carcass with fluted doors', hardware: 'Concealed hinges, wood pulls',
        sizes: [['150 x 40 x 45 cm', 150, 40, 45, 38, 0], ['180 x 40 x 45 cm', 180, 40, 45, 46, 3000]],
        variants: [['Two fluted doors', 0], ['Two doors and drawer', 1400]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Credenza TV Console', style: 'Mid-century modern', kind: 'TV console',
        designVariant: 'Sliding doors on tapered legs',
        description: 'A long walnut console with sliding doors and tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and mortise-and-tenon legs',
        frame: 'Walnut carcass on tapered legs', hardware: 'Finger-pull sliding doors',
        sizes: [['160 x 45 x 55 cm', 160, 45, 55, 52, 0]],
        variants: [['Sliding doors', 0], ['Sliding doors and drawers', 2000]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Media Chest', style: 'Rustic farmhouse', kind: 'Media chest',
        designVariant: 'Plank doors with a lift-up top',
        description: 'A reclaimed pine media chest with plank doors and a lift-up top.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned carcass, screwed plank doors',
        frame: 'Reclaimed pine carcass with plank doors', hardware: 'Black strap hinges',
        sizes: [['140 x 45 x 60 cm', 140, 45, 60, 48, 0]],
        variants: [['Plank doors', 0], ['Plank doors with cable tray', 800]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Floating TV Console', style: 'Minimalist', kind: 'Floating console',
        designVariant: 'Wall-hung with a single long drawer',
        description: 'A wall-hung teak console with a single long drawer and no visible legs.',
        woodSpecies: 'Teak', joinery: 'Screwed carcass, concealed drawer runners',
        frame: 'Teak carcass on wall cleats', hardware: 'Concealed wall cleats, soft-close runners',
        sizes: [['160 x 40 x 40 cm', 160, 40, 40, 30, 0], ['200 x 40 x 40 cm', 200, 40, 40, 37, 4200]],
        variants: [['Single drawer', 0], ['Open shelf only', -600]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany TV Cabinet with Lift Door', style: 'Classic traditional', kind: 'TV cabinet',
        designVariant: 'Lift-up door hides the screen',
        description: 'A mahogany cabinet with a lift-up door that hides the screen when not in use.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame, paneled door',
        frame: 'Solid mahogany carcass with lift-up door', hardware: 'Brass lift stays',
        sizes: [['140 x 50 x 75 cm', 140, 50, 75, 62, 0]],
        variants: [['Lift-up door', 0], ['Lift-up door with side cabinets', 3300]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash TV Bench with Open Shelf', style: 'Japandi', kind: 'TV bench',
        designVariant: 'Low bench with open shelf',
        description: 'A low ash TV bench with an open shelf and rounded corners.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash frame with open shelf', hardware: 'Felt glides',
        sizes: [['140 x 40 x 40 cm', 140, 40, 40, 28, 0]],
        variants: [['Open shelf', 0], ['Shelf with two drawers', 1100]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Media Cabinet', style: 'Art Deco', kind: 'Media cabinet',
        designVariant: 'Curved front with fluted drawers',
        description: 'An ebonized oak media cabinet with a curved front and fluted drawers.',
        woodSpecies: 'White oak', joinery: 'Dovetail drawers, mortise-and-tenon carcass',
        frame: 'Oak carcass with curved front', hardware: 'Brushed brass pulls',
        sizes: [['150 x 45 x 55 cm', 150, 45, 55, 58, 0]],
        variants: [['Two drawers and cabinet', 0], ['Three drawers with fluted front', 2200]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia TV Stand with Iron Frame', style: 'Industrial', kind: 'TV stand',
        designVariant: 'Acacia top on black iron frame',
        description: 'A thick acacia top and open shelf on a black iron frame.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted iron frame, screwed top',
        frame: 'Acacia top and shelf on iron frame', hardware: 'Black iron bolts',
        sizes: [['140 x 40 x 50 cm', 140, 40, 50, 36, 0]],
        variants: [['Open shelf', 0], ['Shelf with cabinet door', 1300]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black iron', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Media Console', style: 'Coastal', kind: 'Media console',
        designVariant: 'Three drawers with beadboard front',
        description: 'A whitewashed pine console with three drawers and beadboard front panels.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass, dovetail drawers',
        frame: 'Solid pine carcass with beadboard front', hardware: 'Nickel knob pulls',
        sizes: [['150 x 42 x 60 cm', 150, 42, 60, 46, 0]],
        variants: [['Three drawers', 0], ['Two drawers and open shelf', -300]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Corner TV Console', style: 'Traditional', kind: 'Corner TV console',
        designVariant: 'Angled corner unit with open niche',
        description: 'A narra corner unit that fits a room corner with an open display niche.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon frame, pegged joints',
        frame: 'Narra corner carcass with open niche', hardware: 'Brass pulls',
        sizes: [['120 x 120 x 50 cm', 120, 120, 50, 54, 0]],
        variants: [['Open niche', 0], ['Niche with glazed door', 2600]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('tv-console', spec))
