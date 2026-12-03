import { buildWoodProduct } from './build-wood-product.js'

export const TABLE_AND_CHAIR_WOOD_DRAFTS = [
    {
        name: 'Shaker Cherry Drop-Leaf Dining Table', style: 'Shaker', kind: 'Dining table',
        designVariant: 'Drop-leaf table for small rooms',
        description: 'A cherry drop-leaf table that opens for guests and folds down to fit a small room.',
        woodSpecies: 'Cherry', joinery: 'Pegged mortise-and-tenon, breadboard ends',
        frame: 'Cherry top with drop leaves on hinged gate legs', hardware: 'Brass hinges',
        sizes: [['120 x 90 x 74 cm (open)', 120, 90, 74, 32, 0], ['160 x 90 x 74 cm (open)', 160, 90, 74, 42, 3800]],
        variants: [['Table only', 0], ['Table with two side chairs', 3600]],
        stains: ['Natural Cherry', 'Dark Cherry'], finishes: ['Oil finish', 'Satin lacquer'],
        colors: [['Cherry', '#8B4A2B'], ['Espresso', '#4A2E22']]
    },
    {
        name: 'Japandi Ash Round Dining Table', style: 'Japandi', kind: 'Dining table',
        designVariant: 'Round pedestal table',
        description: 'A round ash pedestal table with a soft edge and a calm, grounded base.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise pedestal joints',
        frame: 'Round ash top on solid pedestal', hardware: 'Levelling feet',
        sizes: [['Round 100 cm', 100, 100, 74, 36, 0], ['Round 120 cm', 120, 120, 74, 46, 3200]],
        variants: [['Table only', 0], ['Table with bench', 2400]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Rustic Mango Wood Trestle Table', style: 'Rustic farmhouse', kind: 'Dining table',
        designVariant: 'Long trestle table with plank top',
        description: 'A long mango wood plank table on a trestle base for family dinners.',
        woodSpecies: 'Mango wood', joinery: 'Through-tenon trestle joints',
        frame: 'Mango wood plank top on trestle base', hardware: 'Steel trestle bolts',
        sizes: [['180 x 90 x 76 cm', 180, 90, 76, 68, 0], ['220 x 95 x 76 cm', 220, 95, 76, 84, 5200]],
        variants: [['Table only', 0], ['Table with two benches', 4200]],
        stains: ['Natural', 'Honey'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Art Deco Ebonized Oak Pedestal Table', style: 'Art Deco', kind: 'Dining table',
        designVariant: 'Pedestal base with fluted column',
        description: 'An ebonized oak table with a fluted pedestal and a round top.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted column',
        frame: 'Oak top on fluted pedestal', hardware: 'Brushed brass feet',
        sizes: [['Round 110 cm', 110, 110, 75, 48, 0], ['Round 130 cm', 130, 130, 75, 60, 4600]],
        variants: [['Table only', 0], ['Table with four chairs', 7800]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Coastal Whitewashed Pine Extension Table', style: 'Coastal', kind: 'Extension table',
        designVariant: 'Extension table with two leaves',
        description: 'A whitewashed pine table that extends with two leaves for larger gatherings.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw apron, sliding extension frame',
        frame: 'Solid pine top with extension leaves', hardware: 'Nickel extension slides',
        sizes: [['140 x 90 x 75 cm', 140, 90, 75, 50, 0], ['180 x 90 x 75 cm (extended)', 180, 90, 75, 62, 4000]],
        variants: [['Table only', 0], ['Table with bench', 3500]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Classic Mahogany Pedestal Dining Table', style: 'Classic traditional', kind: 'Dining table',
        designVariant: 'Round top with carved pedestal',
        description: 'A mahogany dining table with a round top and a carved pedestal base.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon pedestal, dowelled top',
        frame: 'Solid mahogany top on carved pedestal', hardware: 'Brass casters',
        sizes: [['Round 120 cm', 120, 120, 76, 58, 0], ['Round 150 cm', 150, 150, 76, 76, 8200]],
        variants: [['Table only', 0], ['Table with six chairs', 14500]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Rustic Oak Ladder-Back Chair Pair', style: 'Rustic farmhouse', kind: 'Dining chair pair',
        designVariant: 'Ladder back with rush seat',
        description: 'A pair of oak ladder-back chairs with a woven rush seat.',
        woodSpecies: 'Solid oak', joinery: 'Mortise-and-tenon with pegged stretchers',
        frame: 'Oak ladder back with woven seat', hardware: 'Wooden pegs',
        sizes: [['Chair 45 x 50 x 95 cm', 45, 50, 95, 6, 0]],
        variants: [['Pair of chairs', 0], ['Set of four chairs', 4200]],
        stains: ['Natural Oak', 'Dark Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural rush', '#D8B98A'], ['Grey rush', '#9C978C']]
    },
    {
        name: 'Minimalist Teak Dining Chair Pair', style: 'Minimalist', kind: 'Dining chair pair',
        designVariant: 'Slat-back chairs with a curved top rail',
        description: 'A pair of slim teak chairs with a curved top rail and a plain seat.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed seat frame',
        frame: 'Teak slat back with plywood seat', hardware: 'Felt glides',
        sizes: [['Chair 48 x 52 x 80 cm', 48, 52, 80, 5, 0]],
        variants: [['Pair of chairs', 0], ['Set of four chairs', 4000]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Mid-Century Walnut Lounge Dining Chair', style: 'Mid-century modern', kind: 'Dining chair',
        designVariant: 'Curved walnut back with upholstered seat',
        description: 'A walnut dining chair with a curved back and a padded seat.',
        woodSpecies: 'American black walnut', joinery: 'Steam-bent back, mortise-and-tenon legs',
        frame: 'Walnut frame with steam-bent back', hardware: 'Felt glides',
        sizes: [['Chair 55 x 55 x 80 cm', 55, 55, 80, 7, 0]],
        variants: [['Chair only', 0], ['Chair with fabric seat pad', 600]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Cream fabric', '#E8DCC4']]
    },
    {
        name: 'Scandinavian Beech Counter Stool Pair', style: 'Scandinavian', kind: 'Counter stool pair',
        designVariant: 'Counter-height stools with a dowelled frame',
        description: 'A pair of light beech counter stools with a dowelled frame and a round seat.',
        woodSpecies: 'Beech', joinery: 'Dowel and tenon joints',
        frame: 'Beech stool frame with round seat', hardware: 'Felt glides',
        sizes: [['Stool 40 x 40 x 65 cm', 40, 40, 65, 4, 0]],
        variants: [['Pair of stools', 0], ['Set of four stools', 2300]],
        stains: ['Natural Beech', 'Light Grey Wash'], finishes: ['Matte oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Pale grey', '#B9BCBE']]
    }
].map((spec) => buildWoodProduct('table-and-chair', spec))
