import { buildWoodProduct } from './build-wood-product.js'

export const BENCH_WOOD_DRAFTS = [
    {
        name: 'Scandinavian Oak Entryway Bench', style: 'Scandinavian', kind: 'Bench',
        designVariant: 'Plain bench with slatted seat',
        description: 'A plain oak bench with a slatted seat for a light, simple entryway.',
        woodSpecies: 'European oak', joinery: 'Dowelled slats, mortise-and-tenon legs',
        frame: 'Oak slatted seat on solid legs', hardware: 'Felt glides',
        sizes: [['100 x 35 x 45 cm', 100, 35, 45, 10, 0], ['120 x 35 x 45 cm', 120, 35, 45, 13, 800]],
        variants: [['Slatted seat', 0], ['Seat with cushion', 900]],
        stains: ['Natural Oak', 'Light Smoked Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#D8B98A'], ['Grey wash', '#9C978C']]
    },
    {
        name: 'Mid-Century Walnut Bench with Tapered Legs', style: 'Mid-century modern', kind: 'Bench',
        designVariant: 'Upholstered seat on tapered legs',
        description: 'A walnut bench with an upholstered seat and tapered legs.',
        woodSpecies: 'American black walnut', joinery: 'Floating tenons, mortise-and-tenon legs',
        frame: 'Walnut frame on tapered legs', hardware: 'Brass-tone glides',
        sizes: [['120 x 40 x 45 cm', 120, 40, 45, 14, 0]],
        variants: [['Upholstered seat', 0], ['Solid walnut seat', 900]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Walnut', '#6B4226'], ['Cream fabric', '#E8DCC4']]
    },
    {
        name: 'Rustic Reclaimed-Pine Garden Bench', style: 'Rustic farmhouse', kind: 'Garden bench',
        designVariant: 'Slatted back with plank seat',
        description: 'A reclaimed pine bench with a slatted back and a thick plank seat.',
        woodSpecies: 'Reclaimed pine', joinery: 'Bolted slats, pinned legs',
        frame: 'Reclaimed pine plank seat with slatted back', hardware: 'Galvanised bolts',
        sizes: [['150 x 55 x 85 cm', 150, 55, 85, 24, 0]],
        variants: [['Slatted back', 0], ['Solid back', 600]],
        stains: ['Natural Pine', 'Dark Pine'], finishes: ['Hand-rubbed oil', 'Matte wax'],
        colors: [['Driftwood', '#9A8F80'], ['Honey', '#B5742F']]
    },
    {
        name: 'Minimalist Teak Slatted Bench', style: 'Minimalist', kind: 'Bench',
        designVariant: 'Slatted top on a recessed frame',
        description: 'A teak bench with a slatted top on a recessed frame.',
        woodSpecies: 'Teak', joinery: 'Exposed corner joinery, screwed slats',
        frame: 'Teak slatted top on recessed frame', hardware: 'Felt glides',
        sizes: [['120 x 40 x 42 cm', 120, 40, 42, 15, 0]],
        variants: [['Slatted top', 0], ['Solid top', 700]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Honey teak', '#A8743E'], ['Smoked teak', '#6E4F36']]
    },
    {
        name: 'Classic Mahogany Storage Bench', style: 'Classic traditional', kind: 'Storage bench',
        designVariant: 'Lift-up lid with padded top',
        description: 'A mahogany storage bench with a padded lift-up lid and a paneled base.',
        woodSpecies: 'Mahogany', joinery: 'Mortise-and-tenon frame, pegged lid',
        frame: 'Solid mahogany frame with lift-up lid', hardware: 'Brass soft-close hinges',
        sizes: [['120 x 45 x 48 cm', 120, 45, 48, 22, 0]],
        variants: [['Padded lid', 0], ['Button-tufted lid', 1200]],
        stains: ['Mahogany', 'Cherry'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Deep red', '#6E2B26'], ['Charcoal fabric', '#3B3B3B']]
    },
    {
        name: 'Japandi Ash Low Bench', style: 'Japandi', kind: 'Bench',
        designVariant: 'Low bench with floating seat',
        description: 'A low ash bench with a floating seat for bedroom or entryway use.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash frame with floating seat', hardware: 'Felt glides',
        sizes: [['110 x 38 x 38 cm', 110, 38, 38, 11, 0]],
        variants: [['Plain seat', 0], ['Cushioned seat', 800]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Art Deco Ebonized Oak Bench', style: 'Art Deco', kind: 'Bench',
        designVariant: 'Fluted legs with curved seat',
        description: 'An ebonized oak bench with fluted legs and a curved seat.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted legs',
        frame: 'Oak bench with fluted legs', hardware: 'Brushed brass feet',
        sizes: [['120 x 40 x 46 cm', 120, 40, 46, 16, 0]],
        variants: [['Plain seat', 0], ['Upholstered seat', 1200]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Black', '#1F1F1F'], ['Dark green', '#1F5C4A']]
    },
    {
        name: 'Industrial Acacia Bench with Steel Frame', style: 'Industrial', kind: 'Bench',
        designVariant: 'Thick acacia seat on steel frame',
        description: 'A thick acacia seat on a black steel frame for a loft entry.',
        woodSpecies: 'Solid acacia', joinery: 'Bolted steel frame to acacia seat',
        frame: 'Acacia seat on welded steel frame', hardware: 'Black steel bolts',
        sizes: [['130 x 40 x 45 cm', 130, 40, 45, 20, 0]],
        variants: [['Plain seat', 0], ['Seat with under-shelf', 900]],
        stains: ['Natural Acacia', 'Honey Acacia'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Natural', '#C9A77C'], ['Black steel', '#2B2B2B']]
    },
    {
        name: 'Coastal Whitewashed Pine Rope Bench', style: 'Coastal', kind: 'Bench',
        designVariant: 'Bench with rope detail on the ends',
        description: 'A whitewashed pine bench with rope wrapped around the ends.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw frame',
        frame: 'Solid pine bench with rope detail', hardware: 'Natural rope wrap',
        sizes: [['120 x 38 x 45 cm', 120, 38, 45, 13, 0]],
        variants: [['Plain seat', 0], ['Seat with cushion', 700]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Narra Carved Bench', style: 'Traditional', kind: 'Bench',
        designVariant: 'Carved apron with turned legs',
        description: 'A narra bench with a carved apron and turned legs.',
        woodSpecies: 'Narra', joinery: 'Mortise-and-tenon, pegged legs',
        frame: 'Narra bench with carved apron', hardware: 'Wooden pegs',
        sizes: [['130 x 42 x 46 cm', 130, 42, 46, 18, 0]],
        variants: [['Carved apron', 0], ['Carved apron with cushion', 900]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Natural', '#B07B4F'], ['Dark brown', '#5A3A24']]
    }
].map((spec) => buildWoodProduct('bench', spec))
