import { buildWoodProduct } from './build-wood-product.js'

export const BED_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Platform Bed', style: 'Scandinavian', kind: 'Platform bed',
        designVariant: 'Low platform with slatted base',
        description: 'A low oak platform with a dowelled slat base and no headboard clutter.',
        woodSpecies: 'European oak', joinery: 'Mortise-and-tenon frame with dowelled slats',
        frame: 'Solid oak frame with slatted base', hardware: 'Concealed steel brackets',
        sizes: [['Queen 152 x 203 cm', 162, 212, 35, 58, 0], ['King 183 x 203 cm', 193, 212, 35, 70, 6500]],
        variants: [['Slatted base', 0], ['Solid panel base', 2800]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Rustic Reclaimed-Pine Panel Bed', style: 'Rustic farmhouse', kind: 'Panel bed',
        designVariant: 'Tall plank headboard with wide rails',
        description: 'A plank headboard and wide rails in reclaimed pine with visible knots.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pegged mortise-and-tenon rails',
        frame: 'Plank headboard with solid rails', hardware: 'Black iron bed bolts',
        sizes: [['Double 137 x 191 cm', 147, 200, 110, 62, 0], ['Queen 152 x 203 cm', 162, 212, 110, 70, 4000]],
        variants: [['Plank headboard', 0], ['Upholstered headboard insert', 3500]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Mid-Century Walnut Tapered-Leg Bed', style: 'Mid-century modern', kind: 'Bed frame',
        designVariant: 'Low headboard with tapered legs',
        description: 'A low walnut headboard on tapered legs with a floating look.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and mortise-and-tenon legs',
        frame: 'Walnut frame with slat support', hardware: 'Brass-tone glides',
        sizes: [['Queen 152 x 203 cm', 162, 212, 95, 64, 0], ['King 183 x 203 cm', 193, 212, 95, 78, 7000]],
        variants: [['Headboard only', 0], ['Headboard with nightstand rails', 2200]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Classic Mahogany Four-Poster Bed', style: 'Classic traditional', kind: 'Four-poster bed',
        designVariant: 'Turned posts with optional canopy',
        description: 'Turned mahogany posts and a canopy frame for a traditional bedroom.',
        woodSpecies: 'Mahogany', joinery: 'Turned posts with mortise joints',
        frame: 'Solid mahogany posts and rails', hardware: 'Brass bed bolts',
        sizes: [['Queen 152 x 203 cm', 164, 214, 200, 92, 0], ['King 183 x 203 cm', 195, 214, 200, 108, 9500]],
        variants: [['No canopy', 0], ['Canopy frame', 4500]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Minimalist Teak Low Bed', style: 'Minimalist', kind: 'Platform bed',
        designVariant: 'Low frame with exposed corner joints',
        description: 'A low teak frame with exposed corner joints and no ornament.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery',
        frame: 'Teak frame with slat base', hardware: 'Concealed brackets',
        sizes: [['Queen 152 x 203 cm', 162, 212, 32, 50, 0], ['King 183 x 203 cm', 193, 212, 32, 62, 5800]],
        variants: [['Slat base', 0], ['Built-in storage drawers', 7500]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Rustic Acacia Ladder-Headboard Bed', style: 'Rustic', kind: 'Ladder bed',
        designVariant: 'Ladder-style headboard',
        description: 'A ladder headboard of solid acacia slats pinned into square rails.',
        woodSpecies: 'Acacia', joinery: 'Pinned mortise-and-tenon',
        frame: 'Solid acacia ladder headboard', hardware: 'Black metal bolts',
        sizes: [['Double 137 x 191 cm', 147, 200, 120, 66, 0], ['Queen 152 x 203 cm', 162, 212, 120, 74, 4200]],
        variants: [['Ladder headboard', 0], ['Ladder headboard with shelf', 3000]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Japandi Ash Low Bed Frame', style: 'Japandi', kind: 'Platform bed',
        designVariant: 'Low frame for a futon or mattress',
        description: 'A very low ash frame that sits close to the floor with a soft, grounded feel.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash frame with wooden slats', hardware: 'Felt glides',
        sizes: [['Double 137 x 191 cm', 145, 198, 40, 38, 0], ['Queen 152 x 203 cm', 160, 210, 40, 44, 3000]],
        variants: [['Frame only', 0], ['Frame with under-bed storage', 4800]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Panel Bed', style: 'Art Deco', kind: 'Panel bed',
        designVariant: 'Curved headboard with fluted panel',
        description: 'A curved headboard with a fluted centre panel in ebonized oak.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted panel',
        frame: 'Oak frame with curved headboard', hardware: 'Brushed brass feet',
        sizes: [['Queen 152 x 203 cm', 162, 212, 115, 72, 0], ['King 183 x 203 cm', 193, 212, 115, 86, 7200]],
        variants: [['Fluted headboard', 2500], ['Plain headboard', 0]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Coastal Whitewashed Pine Bunk Bed', style: 'Coastal', kind: 'Bunk bed',
        designVariant: 'Twin over twin bunk',
        description: 'A whitewashed pine bunk with a sturdy ladder and guard rails.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw and dowel joints',
        frame: 'Solid pine bunk frame with guard rails', hardware: 'Nickel-finish bolts',
        sizes: [['Twin over twin 97 x 191 cm', 101, 200, 165, 95, 0], ['Twin over full 97 x 191 cm', 107, 200, 165, 110, 6000]],
        variants: [['Standard ladder', 0], ['Built-in storage steps', 4500]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Shaker Cherry Sleigh Bed', style: 'Shaker', kind: 'Sleigh bed',
        designVariant: 'Scroll-curved headboard and footboard',
        description: 'Gently scrolled cherry rails with pegged joints in a Shaker-inspired form.',
        woodSpecies: 'Cherry', joinery: 'Mortise-and-tenon with pegged joints',
        frame: 'Cherry sleigh rails with slat support', hardware: 'Steel bed rail brackets',
        sizes: [['Queen 152 x 203 cm', 162, 212, 120, 68, 0], ['King 183 x 203 cm', 193, 212, 120, 82, 6200]],
        variants: [['Sleigh rails', 0], ['Upholstered panel insert', 2800]],
        stains: ['Natural Cherry', 'Dark Cherry'], finishes: ['Oil finish', 'Satin lacquer'],
        colors: [['Cherry', '#8B4A2B'], ['Espresso', '#4A2E22']]
    }
].map((spec) => buildWoodProduct('bed', spec))
