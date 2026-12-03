import { buildWoodProduct } from './build-wood-product.js'

export const SHELF_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Ladder Bookshelf', style: 'Scandinavian', kind: 'Bookshelf',
        designVariant: 'Leaning ladder frame with five shelves',
        description: 'A leaning oak ladder frame with five open shelves for books and plants.',
        woodSpecies: 'European oak', joinery: 'Dowelled shelves, mortise-and-tenon frame',
        frame: 'Solid oak ladder frame with open shelves', hardware: 'Wall anchor kit',
        sizes: [['60 x 35 x 160 cm', 60, 35, 160, 22, 0], ['80 x 35 x 180 cm', 80, 35, 180, 30, 2400]],
        variants: [['Five shelves', 0], ['Four shelves with bottom cabinet', 2100]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Open Bookcase', style: 'Mid-century modern', kind: 'Bookcase',
        designVariant: 'Open cubes with tapered plinth',
        description: 'An open walnut bookcase of cubes on a tapered plinth.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons and screwed shelves',
        frame: 'Walnut cube grid on tapered plinth', hardware: 'Wall anchor kit',
        sizes: [['90 x 35 x 120 cm', 90, 35, 120, 34, 0], ['120 x 35 x 150 cm', 120, 35, 150, 46, 4200]],
        variants: [['Open cubes', 0], ['Two cubes with doors', 2600]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Ebony', '#2E2A27']]
    },
    {
        name: 'Rustic Reclaimed-Pine Cubby Bookcase', style: 'Rustic farmhouse', kind: 'Bookcase',
        designVariant: 'Open cubbies with plank shelves',
        description: 'A reclaimed pine bookcase with open cubbies and thick plank shelves.',
        woodSpecies: 'Reclaimed pine', joinery: 'Pinned carcass, screwed shelves',
        frame: 'Reclaimed pine carcass with plank shelves', hardware: 'Wall anchor kit',
        sizes: [['100 x 33 x 180 cm', 100, 33, 180, 46, 0]],
        variants: [['Open cubbies', 0], ['Cubbies with two baskets', 900]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Wall Shelving Unit', style: 'Minimalist', kind: 'Wall shelving',
        designVariant: 'Floating wall shelves in a set',
        description: 'A set of floating teak shelves in a clean wall-mounted grid.',
        woodSpecies: 'Teak', joinery: 'Concealed wall cleats, screwed shelves',
        frame: 'Teak floating shelves on wall cleats', hardware: 'Concealed cleats',
        sizes: [['120 x 25 x 90 cm', 120, 25, 90, 24, 0]],
        variants: [['Three shelves', 0], ['Five shelves', 1300]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Panel-Door Bookcase', style: 'Classic traditional', kind: 'Bookcase',
        designVariant: 'Four shelves behind panel doors',
        description: 'A mahogany bookcase with paneled doors that keep the books dust free.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame, paneled doors',
        frame: 'Solid mahogany carcass with paneled doors', hardware: 'Brass hinges and knobs',
        sizes: [['90 x 35 x 200 cm', 90, 35, 200, 80, 0], ['120 x 35 x 200 cm', 120, 35, 200, 102, 7000]],
        variants: [['Panel doors', 0], ['Glazed doors', 2800]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Natural', '#B07B4F']]
    },
    {
        name: 'Japandi Ash Modular Shelving', style: 'Japandi', kind: 'Modular shelving',
        designVariant: 'Stackable modules with open and closed cubes',
        description: 'Stackable ash modules that mix open and closed cubes for a calm display.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints, screwed modules',
        frame: 'Ash modules with stacking base', hardware: 'Stacking connector pins',
        sizes: [['80 x 35 x 80 cm', 80, 35, 80, 24, 0], ['80 x 35 x 160 cm', 80, 35, 160, 46, 3800]],
        variants: [['Open cubes', 0], ['Mixed open and closed cubes', 1600]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Display Cabinet', style: 'Art Deco', kind: 'Display cabinet',
        designVariant: 'Fluted side panels with glass-front shelves',
        description: 'An ebonized oak cabinet with fluted side panels and shelves for display.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon frame with fluted panels',
        frame: 'Oak carcass with fluted side panels', hardware: 'Brushed brass pulls',
        sizes: [['90 x 40 x 170 cm', 90, 40, 170, 68, 0]],
        variants: [['Solid doors', 0], ['Glazed doors', 3000]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Bookshelf with Steel Brackets', style: 'Industrial', kind: 'Bookshelf',
        designVariant: 'Thick acacia shelves on black steel brackets',
        description: 'Thick acacia shelves held by black steel brackets for an open loft look.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel brackets to acacia shelves',
        frame: 'Acacia shelves on steel brackets', hardware: 'Black steel brackets and bolts',
        sizes: [['90 x 30 x 150 cm', 90, 30, 150, 40, 0]],
        variants: [['Four shelves', 0], ['Five shelves', 900]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Weathered grey', '#8C8A82']]
    },
    {
        name: 'Coastal Whitewashed Pine Corner Shelf', style: 'Coastal', kind: 'Corner shelf',
        designVariant: 'Three-tier corner unit',
        description: 'A whitewashed pine corner unit with three tiers for books and decor.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw carcass',
        frame: 'Solid pine corner carcass', hardware: 'Wall anchor kit',
        sizes: [['70 x 70 x 150 cm', 70, 70, 150, 18, 0]],
        variants: [['Open tiers', 0], ['Tiers with bottom cabinet', 1500]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Five-Tier Etagere', style: 'Traditional', kind: 'Etagere',
        designVariant: 'Five tiers with turned posts',
        description: 'A narra etagere with five tiers and turned corner posts.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon with turned posts',
        frame: 'Narra etagere with turned posts', hardware: 'Brass shelf pins',
        sizes: [['80 x 35 x 170 cm', 80, 35, 170, 28, 0]],
        variants: [['Five tiers', 0], ['Five tiers with drawer', 1700]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('shelf', spec))
