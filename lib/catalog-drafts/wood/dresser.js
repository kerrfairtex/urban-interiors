import { buildWoodProduct } from './build-wood-product.js'

export const DRESSER_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Six-Drawer Dresser', style: 'Scandinavian', kind: 'Dresser',
        designVariant: 'Six drawers with recessed pulls',
        description: 'Six oak drawers with recessed pulls and tapered feet for a clean bedroom wall.',
        woodSpecies: 'European oak', joinery: 'Dovetail drawers, mortise-and-tenon carcass',
        frame: 'Solid oak carcass with plywood back', hardware: 'Recessed pulls, soft-close runners',
        sizes: [['120 x 45 x 80 cm', 120, 45, 80, 48, 0], ['150 x 45 x 80 cm', 150, 45, 80, 60, 5200]],
        variants: [['Six drawers', 0], ['Four drawers and two doors', 1800]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Four-Drawer Dresser', style: 'Mid-century modern', kind: 'Dresser',
        designVariant: 'Four drawers on tapered legs',
        description: 'Four walnut drawers with finger pulls on tapered legs, low and long.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and drawer dovetails',
        frame: 'Walnut carcass on tapered legs', hardware: 'Recessed finger pulls',
        sizes: [['140 x 46 x 75 cm', 140, 46, 75, 52, 0]],
        variants: [['Four drawers', 0], ['Three drawers and cabinet', 1500]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Five-Drawer Chest', style: 'Rustic farmhouse', kind: 'Chest of drawers',
        designVariant: 'Five drawers with black iron pulls',
        description: 'A tall reclaimed pine chest with five drawers and black iron pulls.',
        woodSpecies: 'Reclaimed pine', joinery: 'Through-dovetail drawers, pinned carcass',
        frame: 'Reclaimed pine carcass with plank top', hardware: 'Black iron pulls',
        sizes: [['90 x 45 x 110 cm', 90, 45, 110, 58, 0], ['110 x 45 x 110 cm', 110, 45, 110, 70, 4200]],
        variants: [['Five drawers', 0], ['Three drawers and two doors', 1600]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Low Dresser', style: 'Minimalist', kind: 'Dresser',
        designVariant: 'Low profile with push-to-open drawers',
        description: 'A long, low teak dresser with push-to-open drawers and no visible hardware.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, concealed drawer runners',
        frame: 'Teak carcass on a recessed plinth', hardware: 'Push-to-open runners',
        sizes: [['160 x 45 x 65 cm', 160, 45, 65, 62, 0], ['180 x 45 x 65 cm', 180, 45, 65, 70, 5400]],
        variants: [['Four drawers', 0], ['Two drawers and two doors', 2200]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Highboy', style: 'Classic traditional', kind: 'Highboy',
        designVariant: 'Tall seven-drawer chest with bracket feet',
        description: 'A tall seven-drawer mahogany chest with bracket feet and turned pulls.',
        woodSpecies: 'Mahogany', joinery: 'Hand-cut dovetail drawers, mortise-and-tenon carcass',
        frame: 'Solid mahogany carcass with bracket feet', hardware: 'Turned brass pulls',
        sizes: [['95 x 50 x 150 cm', 95, 50, 150, 84, 0]],
        variants: [['Seven drawers', 0], ['Seven drawers with top cabinet', 3200]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Cane-Panel Dresser', style: 'Japandi', kind: 'Dresser',
        designVariant: 'Two doors with cane panels',
        description: 'A low ash dresser with two cane-panel doors and an open drawer below.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints, drawer dovetails',
        frame: 'Ash carcass with cane door panels', hardware: 'Wooden knob pulls',
        sizes: [['120 x 45 x 75 cm', 120, 45, 75, 50, 0]],
        variants: [['Two cane doors and two drawers', 0], ['Four drawers', -300]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Curved Chest', style: 'Art Deco', kind: 'Chest of drawers',
        designVariant: 'Curved drawer fronts with brass feet',
        description: 'A chest with curved drawer fronts and brushed brass feet in ebonized oak.',
        woodSpecies: 'White oak', joinery: 'Dovetail drawers, mortise-and-tenon carcass',
        frame: 'Oak carcass with curved drawer fronts', hardware: 'Brushed brass pulls and feet',
        sizes: [['110 x 48 x 85 cm', 110, 48, 85, 60, 0]],
        variants: [['Five drawers', 0], ['Three drawers with fluted front', 1800]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Dresser with Iron Handles', style: 'Industrial', kind: 'Dresser',
        designVariant: 'Four drawers with black iron handles',
        description: 'Four thick acacia drawers with black iron handles and a heavy top.',
        woodSpecies: 'Solid acacia', joinery: 'Pinned mortise-and-tenon, drawer dovetails',
        frame: 'Solid acacia carcass with steel corner plates', hardware: 'Black iron handles',
        sizes: [['120 x 45 x 80 cm', 120, 45, 80, 56, 0]],
        variants: [['Four drawers', 0], ['Two drawers and open shelf', 900]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Coastal Whitewashed Pine Beadboard Dresser', style: 'Coastal', kind: 'Dresser',
        designVariant: 'Beadboard front with five drawers',
        description: 'A whitewashed pine dresser with beadboard panels and five drawers.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass, dovetail drawers',
        frame: 'Solid pine carcass with beadboard front', hardware: 'Nickel knob pulls',
        sizes: [['120 x 46 x 90 cm', 120, 46, 90, 54, 0]],
        variants: [['Five drawers', 0], ['Beadboard drawers and doors', 1200]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Traditional Narra Carved-Pull Dresser', style: 'Traditional', kind: 'Dresser',
        designVariant: 'Six drawers with carved pulls',
        description: 'A narra dresser with six drawers and carved wooden pulls.',
        woodSpecies: 'Narra', joinery: 'Hand-cut dovetail drawers, pegged carcass',
        frame: 'Narra carcass with carved drawer pulls', hardware: 'Carved narra pulls',
        sizes: [['130 x 48 x 85 cm', 130, 48, 85, 66, 0]],
        variants: [['Six drawers', 0], ['Six drawers with carved front', 2400]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('dresser', spec))
