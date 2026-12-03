import { buildWoodProduct } from './build-wood-product.js'

export const SHOE_RACK_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Shoe Bench with Cubbies', style: 'Scandinavian', kind: 'Shoe bench',
        designVariant: 'Bench seat over open cubbies',
        description: 'An oak entryway bench with a seat on top and open cubbies for shoes below.',
        woodSpecies: 'European oak', joinery: 'Dowelled carcass, mortise-and-tenon legs',
        frame: 'Solid oak carcass with slatted cubbies', hardware: 'Felt glides',
        sizes: [['80 x 30 x 45 cm', 80, 30, 45, 9, 0], ['100 x 32 x 45 cm', 100, 32, 45, 12, 1200]],
        variants: [['Open cubbies', 0], ['Cubbies with cushioned seat', 900]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Rustic Reclaimed-Pine Slatted Shoe Rack', style: 'Rustic farmhouse', kind: 'Shoe rack',
        designVariant: 'Slatted tiers on a low frame',
        description: 'A simple slatted pine rack with three tiers and a low, open frame.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned butt joints',
        frame: 'Reclaimed pine slatted tiers', hardware: 'Black iron brackets',
        sizes: [['70 x 28 x 60 cm', 70, 28, 60, 6, 0], ['90 x 30 x 65 cm', 90, 30, 65, 8, 700]],
        variants: [['Three tiers', 0], ['Four tiers', 600]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Mid-Century Walnut Tilt-Door Shoe Cabinet', style: 'Mid-century modern', kind: 'Shoe cabinet',
        designVariant: 'Angled louvered doors on tapered legs',
        description: 'A walnut shoe cabinet with angled louvered doors on tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and mortise-and-tenon legs',
        frame: 'Walnut carcass with louvered doors', hardware: 'Brass-tone pulls',
        sizes: [['80 x 35 x 75 cm', 80, 35, 75, 18, 0]],
        variants: [['Two louvered doors', 0], ['Two doors and top drawer', 1200]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Minimalist Teak Slim Shoe Rack', style: 'Minimalist', kind: 'Shoe rack',
        designVariant: 'Slim open shelves on a plinth',
        description: 'A slim teak rack with open shelves on a recessed plinth.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed shelves',
        frame: 'Teak shelves on a recessed plinth', hardware: 'Concealed shelf brackets',
        sizes: [['60 x 25 x 100 cm', 60, 25, 100, 11, 0]],
        variants: [['Four open shelves', 0], ['Three shelves with bench top', 1100]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Entryway Shoe Cabinet', style: 'Classic traditional', kind: 'Shoe cabinet',
        designVariant: 'Two panel doors with a top shelf',
        description: 'A mahogany entryway cabinet with paneled doors and a top shelf for keys.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon paneled doors',
        frame: 'Solid mahogany carcass', hardware: 'Brass knobs and hinges',
        sizes: [['90 x 35 x 85 cm', 90, 35, 85, 26, 0]],
        variants: [['Two panel doors', 0], ['Two doors with drawer', 1500]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Wall-Mounted Shoe Shelf', style: 'Japandi', kind: 'Wall shelf',
        designVariant: 'Wall-mounted slatted shelf',
        description: 'A slim ash shelf mounted on the wall with slats for airflow.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise slats',
        frame: 'Ash slatted shelf with wall battens', hardware: 'Concealed wall battens',
        sizes: [['90 x 25 x 30 cm', 90, 25, 30, 5, 0]],
        variants: [['Slatted shelf', 0], ['Slatted shelf with hooks', 400]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Coastal Whitewashed Pine Shoe Bench', style: 'Coastal', kind: 'Shoe bench',
        designVariant: 'Bench with woven rope detail',
        description: 'A whitewashed pine bench with a rope-wrapped seat and open storage below.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass',
        frame: 'Solid pine bench with open base', hardware: 'Rope-wrapped seat rails',
        sizes: [['90 x 35 x 45 cm', 90, 35, 45, 14, 0]],
        variants: [['Open base', 0], ['Base with two shoe trays', 800]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Industrial Acacia Shoe Rack with Steel Frame', style: 'Industrial', kind: 'Shoe rack',
        designVariant: 'Acacia shelves in a black steel frame',
        description: 'Solid acacia shelves set in a black steel frame for a loft entry.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel frame, screwed shelves',
        frame: 'Acacia shelves in welded steel frame', hardware: 'Powder-coated steel bolts',
        sizes: [['80 x 30 x 90 cm', 80, 30, 90, 16, 0]],
        variants: [['Three shelves', 0], ['Four shelves', 700]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Narra Slat Shoe Rack', style: 'Traditional', kind: 'Shoe rack',
        designVariant: 'Angled slats for shoe drainage',
        description: 'A narra rack with angled slats that keep shoes ventilated and tidy.',
        woodSpecies: 'Narra', joinery: 'Pegged slat joints',
        frame: 'Narra slatted frame', hardware: 'Wooden pegs',
        sizes: [['70 x 30 x 80 cm', 70, 30, 80, 12, 0]],
        variants: [['Three tiers', 0], ['Four tiers with lower drawer', 1300]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    },
    {
        name: 'Ash Louvered-Door Shoe Cabinet', style: 'Modern', kind: 'Shoe cabinet',
        designVariant: 'Louvered doors with two shelves',
        description: 'An ash shoe cabinet with louvered doors that hide shoes but let air through.',
        woodSpecies: 'Ash', joinery: 'Screwed and dowelled carcass',
        frame: 'Ash carcass with louvered doors', hardware: 'Concealed hinges, bar pulls',
        sizes: [['80 x 33 x 100 cm', 80, 33, 100, 21, 0]],
        variants: [['Two louvered doors', 0], ['Four shelves with doors', 900]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte lacquer', 'Oil finish'],
        colors: [['Natural', '#D8B98A'], ['Grey', '#9C978C']]
    }
].map((spec) => buildWoodProduct('shoe-rack', spec))
