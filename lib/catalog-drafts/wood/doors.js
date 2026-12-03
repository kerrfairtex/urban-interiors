import { buildWoodProduct } from './build-wood-product.js'

export const DOORS_WOOD_DRAFTS = [
    {
        name: 'Solid Oak Six-Panel Interior Door', style: 'Classic', kind: 'Interior door',
        designVariant: 'Six raised panels',
        description: 'A solid oak interior door with six raised panels.',
        woodSpecies: 'European oak', joinery: 'Mortise-and-tenon stiles and rails, floating panels',
        frame: 'Solid oak stiles, rails and raised panels', hardware: 'Brass hinges, lever handle',
        sizes: [['Single 80 x 200 x 4.5 cm', 80, 4.5, 200, 28, 0], ['Double 160 x 200 x 4.5 cm', 160, 4.5, 200, 56, 9800]],
        variants: [['Unfinished pre-hung', 0], ['Pre-hung with frame', 1600]],
        stains: ['Natural Oak', 'Honey Oak'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mahogany Louvered Door', style: 'Colonial', kind: 'Louvered door',
        designVariant: 'Full-height louvered panels',
        description: 'A mahogany louvered door for ventilation between rooms.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame, fixed louvers',
        frame: 'Mahogany frame with fixed louvers', hardware: 'Black butt hinges',
        sizes: [['Single 80 x 200 x 4 cm', 80, 4, 200, 24, 0], ['Double 160 x 200 x 4 cm', 160, 4, 200, 48, 8200]],
        variants: [['Full louvers', 0], ['Half louvers with panel', 900]],
        stains: ['Mahogany', 'Cherry'], finishes: ['Satin lacquer', 'Hand-rubbed oil'],
        colors: [['Natural', '#B07B4F'], ['Deep red', '#6E2B26']]
    },
    {
        name: 'Reclaimed Pine Plank Ledge Door', style: 'Rustic', kind: 'Ledge door',
        designVariant: 'Vertical planks with ledge and brace',
        description: 'A reclaimed pine plank door with a ledge and brace for a barn-style entry.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned planks on ledge and brace',
        frame: 'Reclaimed pine planks with ledge and brace', hardware: 'Black strap hinges, iron latch',
        sizes: [['Single 90 x 200 x 4.5 cm', 90, 4.5, 200, 36, 0]],
        variants: [['Ledge and brace', 0], ['Ledge and brace with window', 2200]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Teak Slat Entry Door', style: 'Minimalist', kind: 'Entry door',
        designVariant: 'Vertical slats with a recessed panel',
        description: 'A teak entry door of vertical slats over a recessed solid panel.',
        woodSpecies: 'Teak', joinery: 'Mortise-and-tenon frame, screwed slats',
        frame: 'Teak slats over recessed panel', hardware: 'Concealed hinges, flush pull',
        sizes: [['Single 90 x 210 x 5 cm', 90, 5, 210, 40, 0], ['Double 180 x 210 x 5 cm', 180, 5, 210, 80, 12500]],
        variants: [['Vertical slats', 0], ['Slats with glazed panel', 3600]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Raised-Panel Door', style: 'Classic traditional', kind: 'Interior door',
        designVariant: 'Two raised panels with bolection moulding',
        description: 'A mahogany door with two raised panels and bolection moulding.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon with raised panels',
        frame: 'Solid mahogany stiles, rails and raised panels', hardware: 'Brass knob and hinges',
        sizes: [['Single 80 x 200 x 4.5 cm', 80, 4.5, 200, 30, 0], ['Double 160 x 200 x 4.5 cm', 160, 4.5, 200, 60, 11000]],
        variants: [['Two raised panels', 0], ['Four raised panels', 2400]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Sliding Door', style: 'Japandi', kind: 'Sliding door',
        designVariant: 'Full-height sliding panel with ash frame',
        description: 'A full-height ash sliding door on a top-hung track.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise frame, screwed panels',
        frame: 'Ash frame with full-height panel', hardware: 'Top-hung sliding track, wooden pull',
        sizes: [['Single 90 x 200 x 4 cm', 90, 4, 200, 26, 0], ['Double 180 x 200 x 4 cm', 180, 4, 200, 52, 9400]],
        variants: [['Solid panel', 0], ['Panel with frosted insert', 1500]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Fluted Door', style: 'Art Deco', kind: 'Interior door',
        designVariant: 'Fluted panels with brass escutcheons',
        description: 'An ebonized oak door with fluted panels and brass escutcheons.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted panels',
        frame: 'Oak stiles and rails with fluted panels', hardware: 'Brushed brass handle and escutcheons',
        sizes: [['Single 80 x 200 x 4.5 cm', 80, 4.5, 200, 30, 0]],
        variants: [['Fluted panels', 0], ['Fluted panels with glazed top', 2800]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Acacia Barn Door', style: 'Industrial', kind: 'Barn door',
        designVariant: 'Plank door on an exposed track',
        description: 'A solid acacia plank barn door on an exposed black steel track.',
        woodSpecies: 'Solid acacia', joinery: 'Pinned planks on steel track brackets',
        frame: 'Acacia planks with steel track brackets', hardware: 'Black steel track and rollers',
        sizes: [['Single 90 x 210 x 4.5 cm', 90, 4.5, 210, 42, 0], ['Double 180 x 210 x 4.5 cm', 180, 4.5, 210, 84, 13500]],
        variants: [['Plank door on track', 0], ['Plank door with steel X brace', 1700]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Coastal Whitewashed Pine Batten Door', style: 'Coastal', kind: 'Batten door',
        designVariant: 'Vertical battens with cross braces',
        description: 'A whitewashed pine batten door with vertical battens and cross braces.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw battens, cross braces',
        frame: 'Pine battens with cross braces', hardware: 'Nickel hinges and knob',
        sizes: [['Single 80 x 200 x 3.5 cm', 80, 3.5, 200, 22, 0]],
        variants: [['Battens with cross braces', 0], ['Battens with glazed top', 1500]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Carved Panel Door', style: 'Traditional', kind: 'Interior door',
        designVariant: 'Carved centre panel with paneled stiles',
        description: 'A narra door with a carved centre panel and paneled stiles.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon, pegged panels',
        frame: 'Narra stiles and rails with carved panel', hardware: 'Brass lever and hinges',
        sizes: [['Single 85 x 210 x 4.5 cm', 85, 4.5, 210, 34, 0], ['Double 170 x 210 x 4.5 cm', 170, 4.5, 210, 68, 12000]],
        variants: [['Carved centre panel', 0], ['Carved panel with glazed top', 2600]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('doors', spec))
