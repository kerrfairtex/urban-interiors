import { buildWoodProduct } from './build-wood-product.js'

export const BUFFET_AND_SIDEBOARD_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Sideboard with Sliding Doors', style: 'Scandinavian', kind: 'Sideboard',
        designVariant: 'Two sliding doors with inner shelves',
        description: 'A low oak sideboard with two sliding doors and adjustable inner shelves.',
        woodSpecies: 'European oak', joinery: 'Dowelled carcass, mortise-and-tenon legs',
        frame: 'Oak carcass with sliding doors', hardware: 'Top-hung door tracks',
        sizes: [['150 x 45 x 80 cm', 150, 45, 80, 58, 0], ['180 x 45 x 80 cm', 180, 45, 80, 70, 4600]],
        variants: [['Two sliding doors', 0], ['Two doors and three drawers', 2400]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Credenza Sideboard', style: 'Mid-century modern', kind: 'Credenza',
        designVariant: 'Four drawers and two doors on tapered legs',
        description: 'A long walnut credenza with four drawers, two doors, and tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons, drawer dovetails',
        frame: 'Walnut carcass on tapered legs', hardware: 'Recessed finger pulls',
        sizes: [['180 x 45 x 75 cm', 180, 45, 75, 74, 0]],
        variants: [['Four drawers and two doors', 0], ['Six drawers', 1800]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Buffet Cabinet', style: 'Rustic farmhouse', kind: 'Buffet',
        designVariant: 'Plank doors with iron pulls',
        description: 'A reclaimed pine buffet with plank doors, iron pulls, and a plank top.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned carcass, screwed plank doors',
        frame: 'Reclaimed pine carcass with plank top', hardware: 'Black iron pulls and strap hinges',
        sizes: [['150 x 45 x 85 cm', 150, 45, 85, 66, 0]],
        variants: [['Two doors and two drawers', 0], ['Three doors and drawer', 1500]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Sideboard with Drawers', style: 'Minimalist', kind: 'Sideboard',
        designVariant: 'Long low sideboard with push-open drawers',
        description: 'A long, low teak sideboard with push-open drawers and no visible hardware.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, concealed runners',
        frame: 'Teak carcass on recessed plinth', hardware: 'Push-to-open runners',
        sizes: [['200 x 45 x 60 cm', 200, 45, 60, 80, 0]],
        variants: [['Four drawers and two doors', 0], ['Six drawers', 2000]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Buffet with Carved Panels', style: 'Classic traditional', kind: 'Buffet',
        designVariant: 'Carved door panels with brass pulls',
        description: 'A mahogany buffet with carved door panels, brass pulls, and a moulded top.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame, paneled doors',
        frame: 'Solid mahogany carcass with carved panels', hardware: 'Brass pulls and hinges',
        sizes: [['160 x 48 x 85 cm', 160, 48, 85, 92, 0]],
        variants: [['Two doors and three drawers', 0], ['Glazed upper cabinet', 4800]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Low Sideboard', style: 'Japandi', kind: 'Sideboard',
        designVariant: 'Low sideboard with slatted front',
        description: 'A low ash sideboard with a slatted front and recessed wooden pulls.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash carcass with slatted front', hardware: 'Recessed wooden pulls',
        sizes: [['160 x 42 x 65 cm', 160, 42, 65, 56, 0]],
        variants: [['Two doors and open shelf', 0], ['Three drawers', 800]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Buffet with Fluted Drawers', style: 'Art Deco', kind: 'Buffet',
        designVariant: 'Fluted drawer fronts with brass feet',
        description: 'An ebonized oak buffet with fluted drawer fronts and brushed brass feet.',
        woodSpecies: 'White oak', joinery: 'Dovetail drawers, mortise-and-tenon carcass',
        frame: 'Oak carcass with fluted drawer fronts', hardware: 'Brushed brass pulls and feet',
        sizes: [['160 x 46 x 80 cm', 160, 46, 80, 74, 0]],
        variants: [['Three drawers and two doors', 0], ['Five drawers', 1600]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Sideboard with Steel Legs', style: 'Industrial', kind: 'Sideboard',
        designVariant: 'Acacia front on black steel legs',
        description: 'A solid acacia sideboard with drawers on black steel legs.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel legs, pinned drawers',
        frame: 'Solid acacia carcass on steel legs', hardware: 'Black iron handles',
        sizes: [['160 x 45 x 75 cm', 160, 45, 75, 68, 0]],
        variants: [['Two drawers and two doors', 0], ['Three drawers', 800]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Buffet with Shelf', style: 'Coastal', kind: 'Buffet',
        designVariant: 'Open shelf with two drawers and two doors',
        description: 'A whitewashed pine buffet with an open shelf, two drawers, and two doors.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass, dovetail drawers',
        frame: 'Solid pine carcass with open shelf', hardware: 'Nickel knob pulls',
        sizes: [['140 x 45 x 85 cm', 140, 45, 85, 60, 0]],
        variants: [['Two drawers and two doors', 0], ['Three drawers', 600]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Carved Sideboard', style: 'Traditional', kind: 'Sideboard',
        designVariant: 'Carved front with three drawers',
        description: 'A narra sideboard with a carved front and three drawers.',
        woodSpecies: 'Narra', joinery: 'Hand-cut dovetail drawers, mortise-and-tenon carcass',
        frame: 'Narra carcass with carved front', hardware: 'Carved narra pulls',
        sizes: [['170 x 48 x 80 cm', 170, 48, 80, 82, 0]],
        variants: [['Three drawers and two doors', 0], ['Carved doors with glass insert', 3400]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('buffet-and-sideboard', spec))
