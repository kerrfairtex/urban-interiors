import { buildWoodProduct } from './build-wood-product.js'

export const DINING_ROOM_SETS_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Six-Seater Dining Set', style: 'Scandinavian', kind: 'Dining set',
        designVariant: 'Rectangular table with six chairs',
        description: 'A rectangular oak table with six matching spindle-back chairs.',
        woodSpecies: 'European oak', joinery: 'Mortise-and-tenon table, dowelled chairs',
        frame: 'Solid oak table and chairs', hardware: 'Concealed table-top fixings',
        sizes: [['180 x 90 x 75 cm', 180, 90, 75, 84, 0], ['200 x 95 x 75 cm', 200, 95, 75, 92, 5400]],
        variants: [['Table + 6 chairs', 0], ['Table + 4 chairs', -4000]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Four-Seater Set with Bench', style: 'Mid-century modern', kind: 'Dining set',
        designVariant: 'Table with bench and two chairs',
        description: 'A walnut table with a matching bench and two chairs on tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons, mortise-and-tenon legs',
        frame: 'Solid walnut top with tapered legs', hardware: 'Wood-movement brackets',
        sizes: [['160 x 90 x 75 cm', 160, 90, 75, 62, 0]],
        variants: [['Table + bench + 2 chairs', 0], ['Table + 4 chairs', 2600]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Charcoal chairs', '#3B3B3B']]
    },
    {
        name: 'Rustic Mango Wood Six-Seater Farmhouse Set', style: 'Rustic farmhouse', kind: 'Dining set',
        designVariant: 'Farmhouse table with mixed chairs and bench',
        description: 'A mango wood farmhouse table with four chairs and a bench for a casual family table.',
        woodSpecies: 'Mango wood', joinery: 'Through-tenon trestle, pegged chairs',
        frame: 'Mango wood plank table on trestle base', hardware: 'Steel trestle bolts',
        sizes: [['200 x 95 x 76 cm', 200, 95, 76, 88, 0], ['220 x 100 x 76 cm', 220, 100, 76, 98, 6000]],
        variants: [['Table + 4 chairs + bench', 0], ['Table + 6 chairs', 2800]],
        stains: ['Natural', 'Honey'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Minimalist Teak Four-Seater Set', style: 'Minimalist', kind: 'Dining set',
        designVariant: 'Plain table with four slim chairs',
        description: 'A plain teak table with four slim chairs and no decoration.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed chair frames',
        frame: 'Teak table and slat-back chairs', hardware: 'Felt glides',
        sizes: [['140 x 80 x 75 cm', 140, 80, 75, 54, 0], ['160 x 85 x 75 cm', 160, 85, 75, 64, 4800]],
        variants: [['Table + 4 chairs', 0], ['Table + 2 chairs and bench', 1800]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Eight-Seater Dining Set', style: 'Classic traditional', kind: 'Dining set',
        designVariant: 'Long table with eight chairs',
        description: 'A formal mahogany table with eight upholstered chairs for dinner parties.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon apron, dowelled chairs',
        frame: 'Solid mahogany table and upholstered chairs', hardware: 'Brass casters',
        sizes: [['240 x 110 x 76 cm', 240, 110, 76, 130, 0]],
        variants: [['Table + 8 chairs', 0], ['Table + 6 chairs', -8000]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Charcoal fabric', '#3B3B3B']]
    },
    {
        name: 'Japandi Ash Four-Seater Set with Round Table', style: 'Japandi', kind: 'Dining set',
        designVariant: 'Round table with four low-back chairs',
        description: 'A round ash table with four low-back chairs in a calm Japandi palette.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints, pegged chairs',
        frame: 'Ash round table and low-back chairs', hardware: 'Levelling feet',
        sizes: [['Round 110 cm', 110, 110, 74, 58, 0]],
        variants: [['Table + 4 chairs', 0], ['Table + 2 chairs', -2000]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Moss', '#6B705C']]
    },
    {
        name: 'Art Deco Ebonized Oak Six-Seater Set', style: 'Art Deco', kind: 'Dining set',
        designVariant: 'Table with fluted-back chairs',
        description: 'An ebonized oak table with six fluted-back chairs in an Art Deco style.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted detail',
        frame: 'Oak table and fluted-back chairs', hardware: 'Brushed brass feet',
        sizes: [['180 x 95 x 76 cm', 180, 95, 76, 96, 0]],
        variants: [['Table + 6 chairs', 0], ['Table + 4 chairs', -4000]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Coastal Whitewashed Pine Six-Seater Set', style: 'Coastal', kind: 'Dining set',
        designVariant: 'Plank table with six slat-back chairs',
        description: 'A whitewashed pine plank table with six slat-back chairs.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw apron, dowelled chairs',
        frame: 'Pine plank table and slat-back chairs', hardware: 'Nickel bolts',
        sizes: [['180 x 90 x 75 cm', 180, 90, 75, 78, 0]],
        variants: [['Table + 6 chairs', 0], ['Table + 4 chairs and bench', 2200]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Shaker Cherry Six-Seater Set with Ladder-Back Chairs', style: 'Shaker', kind: 'Dining set',
        designVariant: 'Table with six ladder-back chairs',
        description: 'A cherry table with six ladder-back chairs and pegged Shaker joinery.',
        woodSpecies: 'Cherry', joinery: 'Pegged mortise-and-tenon',
        frame: 'Cherry table and ladder-back chairs', hardware: 'Wooden pegs',
        sizes: [['170 x 95 x 75 cm', 170, 95, 75, 80, 0]],
        variants: [['Table + 6 chairs', 0], ['Table + 4 chairs', -3600]],
        stains: ['Natural Cherry', 'Dark Cherry'], finishes: ['Oil finish', 'Satin lacquer'],
        colors: [['Cherry', '#8B4A2B'], ['Espresso', '#4A2E22']]
    },
    {
        name: 'Narra Extendable Dining Set', style: 'Traditional', kind: 'Dining set',
        designVariant: 'Extendable table with six chairs',
        description: 'A narra table that extends from six to eight seats with carved chair backs.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon, sliding extension frame',
        frame: 'Narra extension table with carved chairs', hardware: 'Steel extension slides',
        sizes: [['160 x 95 x 76 cm', 160, 95, 76, 90, 0], ['200 x 95 x 76 cm (extended)', 200, 95, 76, 104, 6200]],
        variants: [['Table + 6 chairs', 0], ['Table + 4 chairs', -4200]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('dining-room-sets', spec))
