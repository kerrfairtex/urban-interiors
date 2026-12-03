import { buildWoodProduct } from './build-wood-product.js'

export const SOFA_WOOD_DRAFTS = [
    {
        name: 'Mid-Century Walnut Sofa', style: 'Mid-century modern', kind: 'Sofa',
        designVariant: 'Three-seat sofa with tapered legs',
        description: 'Tapered walnut legs and a low, deep seat for a calm, mid-century living room.',
        woodSpecies: 'American black walnut', joinery: 'Mortise-and-tenon frame with corner blocks',
        frame: 'Kiln-dried hardwood frame on a sinuous spring base', hardware: 'Tapered legs with felt glides',
        sizes: [['Two-seater 160 cm', 160, 88, 76, 44, 0], ['Three-seater 210 cm', 210, 88, 76, 58, 3500]],
        variants: [['Standard cushions', 0], ['Feather-filled cushions', 1200]],
        stains: ['Natural Walnut', 'Dark Walnut'], finishes: ['Matte oil', 'Satin lacquer'],
        colors: [['Cream linen', '#E8DCC4'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Rustic Acacia Slat-Back Sofa', style: 'Rustic farmhouse', kind: 'Sofa',
        designVariant: 'Two-seat sofa with exposed slat back',
        description: 'Exposed acacia slats across the back and a sturdy bench seat for a relaxed farmhouse look.',
        woodSpecies: 'Solid acacia', joinery: 'Through-dowel and bolted joints',
        frame: 'Solid acacia frame with slatted back', hardware: 'Black steel bolts, felt glides',
        sizes: [['Two-seater 150 cm', 150, 85, 80, 42, 0], ['Three-seater 200 cm', 200, 85, 80, 56, 4200]],
        variants: [['Plain seat cushions', 0], ['Woven seat cushions', 900]],
        stains: ['Natural', 'Honey Oak'], finishes: ['Hand-rubbed oil', 'Matte lacquer'],
        colors: [['Oatmeal', '#D9CBB0'], ['Slate grey', '#5E6266']]
    },
    {
        name: 'Japandi Ash Low Sofa', style: 'Japandi', kind: 'Sofa',
        designVariant: 'Low-profile sofa with square arms',
        description: 'A low ash frame with square arms and a quiet, floating silhouette.',
        woodSpecies: 'Ash', joinery: 'Blind-mortise joints',
        frame: 'Ash frame on a low platform base', hardware: 'Brass-tone levelling feet',
        sizes: [['Two-seater 165 cm', 165, 82, 68, 40, 0], ['Three-seater 215 cm', 215, 82, 68, 52, 3800]],
        variants: [['Loose cushions', 0], ['Sectional corner add-on', 5500]],
        stains: ['Natural Ash', 'Smoked Ash'], finishes: ['Matte oil', 'Clear lacquer'],
        colors: [['Oat', '#D8CBB3'], ['Moss', '#6B705C']]
    },
    {
        name: 'Classic Mahogany Rolled-Arm Sofa', style: 'Classic traditional', kind: 'Sofa',
        designVariant: 'Rolled arms with button-tufted back',
        description: 'Rolled arms and a tufted back on a solid mahogany frame for a formal parlour.',
        woodSpecies: 'Mahogany', joinery: 'Doweled and glued corner blocks',
        frame: 'Kiln-dried mahogany frame with hand-tied springs', hardware: 'Brass nail-head trim',
        sizes: [['Two-seater 170 cm', 170, 90, 80, 48, 0], ['Three-seater 220 cm', 220, 90, 80, 62, 5200]],
        variants: [['Button-tufted back', 1500], ['Plain back', 0]],
        stains: ['Mahogany', 'Cherry Red'], finishes: ['French polish', 'Satin lacquer'],
        colors: [['Oxblood', '#6E2B26'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Minimalist Teak Modular Sofa', style: 'Minimalist', kind: 'Modular sofa',
        designVariant: 'Modular units on a timber plinth',
        description: 'Independent teak modules on a plinth base that can be arranged in any layout.',
        woodSpecies: 'Teak', joinery: 'Mortise-and-tenon plinth with screwed corner joints',
        frame: 'Teak frame on a plinth base', hardware: 'Concealed connector brackets',
        sizes: [['Single module 90 cm', 90, 90, 70, 22, 0], ['Three-module 270 cm', 270, 90, 70, 66, 6500]],
        variants: [['Armless modules', 0], ['With chaise module', 4800]],
        stains: ['Natural Teak', 'Dark Teak'], finishes: ['Teak oil', 'Matte lacquer'],
        colors: [['Sand', '#CDBBA0'], ['Charcoal', '#3B3B3B']]
    },
    {
        name: 'Coastal Whitewashed Pine Sofa', style: 'Coastal', kind: 'Sofa',
        designVariant: 'Wide lounge sofa with whitewashed finish',
        description: 'A wide pine lounge sofa with a soft whitewashed finish for beach-house interiors.',
        woodSpecies: 'Pine', joinery: 'Pocket-screw and dowel joints',
        frame: 'Solid pine frame on a sprung base', hardware: 'Nickel-finish bolts',
        sizes: [['Two-seater 160 cm', 160, 90, 80, 40, 0], ['Three-seater 210 cm', 210, 90, 80, 53, 3000]],
        variants: [['Fixed cushions', 0], ['Canvas slipcovers', 1200]],
        stains: ['Whitewash', 'Natural Pine'], finishes: ['Matte wax', 'Matte lacquer'],
        colors: [['Sea glass', '#A7B9B0'], ['Cream', '#EFE6D2']]
    },
    {
        name: 'Art Deco Ebonized Oak Sofa', style: 'Art Deco', kind: 'Sofa',
        designVariant: 'Curved back with fluted panels',
        description: 'Fluted panels and a curved back in ebonized oak for a bold Art Deco statement.',
        woodSpecies: 'White oak', joinery: 'Mortise-and-tenon with fluted detail',
        frame: 'Oak frame with curved back panels', hardware: 'Brushed brass feet',
        sizes: [['Two-seater 160 cm', 160, 85, 78, 46, 0], ['Three-seater 200 cm', 200, 85, 78, 58, 4000]],
        variants: [['Fluted back', 2000], ['Plain back', 0]],
        stains: ['Ebonized Oak', 'Natural Oak'], finishes: ['Gloss lacquer', 'Matte oil'],
        colors: [['Emerald velvet', '#1F5C4A'], ['Ivory bouclé', '#EDE6D3']]
    },
    {
        name: 'Traditional Narra Camelback Sofa', style: 'Traditional', kind: 'Sofa',
        designVariant: 'Camelback with carved crest',
        description: 'A camelback silhouette with a carved narra crest rail.',
        woodSpecies: 'Narra', joinery: 'Hand-cut dovetail corner joints',
        frame: 'Narra frame with carved crest rail', hardware: 'Brass casters',
        sizes: [['Two-seater 165 cm', 165, 88, 92, 50, 0], ['Three-seater 215 cm', 215, 88, 92, 64, 5600]],
        variants: [['Carved crest', 2500], ['Plain crest', 0]],
        stains: ['Natural Narra', 'Dark Narra'], finishes: ['Hand-rubbed oil', 'Satin lacquer'],
        colors: [['Bordeaux', '#6A2332'], ['Taupe', '#8C8273']]
    },
    {
        name: 'Scandinavian Beech Two-Seat Sofa', style: 'Scandinavian', kind: 'Sofa',
        designVariant: 'Two-seat sofa with thin arms',
        description: 'Slim beech arms and a light frame for small Scandinavian living rooms.',
        woodSpecies: 'Beech', joinery: 'Dowel and tenon joints',
        frame: 'Beech frame with thin arms', hardware: 'Felt glides',
        sizes: [['Two-seater 140 cm', 140, 82, 74, 34, 0]],
        variants: [['Standard cushions', 0], ['Down-filled cushions', 1500]],
        stains: ['Natural Beech', 'Light Grey Wash'], finishes: ['Matte oil', 'Matte lacquer'],
        colors: [['Pale grey', '#B9BCBE'], ['Off white', '#F1EEE7']]
    },
    {
        name: 'Modern Gmelina L-Shape Sofa', style: 'Modern', kind: 'Sectional sofa',
        designVariant: 'L-shaped corner sectional',
        description: 'A corner sectional on a gmelina frame with a clean, low profile.',
        woodSpecies: 'Gmelina', joinery: 'Screwed and glued frame with corner blocks',
        frame: 'Gmelina frame with sprung base', hardware: 'Black metal glides',
        sizes: [['L-shape 250 x 170 cm', 250, 170, 75, 88, 0], ['L-shape 280 x 200 cm', 280, 200, 75, 104, 5200]],
        variants: [['Left-facing chaise', 0], ['Right-facing chaise', 0]],
        stains: ['Natural', 'Dark Brown'], finishes: ['Matte lacquer', 'Oil finish'],
        colors: [['Stone', '#A29C92'], ['Navy', '#2D3A4F']]
    }
].map((spec) => buildWoodProduct('sofa', spec))
