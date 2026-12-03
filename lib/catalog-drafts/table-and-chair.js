// Staged products for the "Table and chair" category. Not registered in lib/seed.js yet:
// every product is published:false with empty photo URLs, and the product list does not
// filter on `published`, so registering these now would show them to shoppers.
// Prices are placeholders (priceStatus:"placeholder"); dimensions and materials are drafts
// to confirm before publishing. The `price` on each choice is the add-on in PHP.

const NO_PHOTOS = { front: null, back: null, side: null, top: null, detail: null }
const PLACEHOLDER_PRICE = { basePrice: 0, priceStatus: 'placeholder' }

const choice = (name, priceDelta = 0) => ({ name, priceDelta })
const colorChoice = (name, hex, priceDelta = 0) => ({ name, hex, priceDelta })
const size = (name, width, depth, height, weight, priceDelta = 0) =>
    ({ name, width, depth, height, weight, priceDelta })
const variant = (name, seats, priceDelta = 0) => ({ name, seats, priceDelta })

export const TABLE_AND_CHAIR_DRAFTS = [
    {
        name: 'Scandinavian Oak Round Dining Set',
        slug: 'scandinavian-oak-round-dining-set',
        category: 'table-and-chair',
        style: 'Scandinavian',
        kind: 'Dining set',
        designVariant: 'Round table with four chairs',
        description: 'A light, round oak table on a single pedestal with four spindle-back chairs. Simple lines and visible grain suit small dining rooms and breakfast corners.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'European oak',
        construction: {
            joinery: 'Mortise-and-tenon leg-to-apron joints; dowelled chair joints',
            frame: 'Solid oak top with pedestal base',
            hardware: 'Concealed table-top fixings, felt glides'
        },
        sizes: [
            size('Ø 100 cm', 100, 100, 74, 38),
            size('Ø 120 cm', 120, 120, 74, 46, 0)
        ],
        variants: [variant('Table + 4 chairs', 4), variant('Table + 2 chairs', 2), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Honey Oak'), choice('Smoked Oak')],
            finish: [choice('Hand-rubbed oil & wax'), choice('Matte lacquer')],
            color: [colorChoice('Natural oak', '#D8B98A'), colorChoice('Smoked oak', '#8A7057')]
        }
    },
    {
        name: 'Mid-Century Walnut Dining Table with Bench',
        slug: 'mid-century-walnut-dining-table-with-bench',
        category: 'table-and-chair',
        style: 'Mid-century modern',
        kind: 'Dining set',
        designVariant: 'Table with bench and two chairs',
        description: 'Tapered legs and a long walnut top with a matching bench. The bench and two chairs keep the table open and relaxed for everyday family meals.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'American black walnut',
        construction: {
            joinery: 'Floating tenons on the top; mortise-and-tenon legs',
            frame: 'Solid walnut top, tapered solid legs, bench to match',
            hardware: 'Seasonal wood-movement brackets under the top'
        },
        sizes: [
            size('160 cm', 160, 90, 75, 52),
            size('200 cm', 200, 95, 75, 64, 0)
        ],
        variants: [variant('Table + bench + 2 chairs', 4), variant('Table + 4 chairs', 4), variant('Table only', 0)],
        options: {
            stain: [choice('Natural Walnut'), choice('Dark Walnut'), choice('Ebony')],
            finish: [choice('Matte lacquer'), choice('Hand-rubbed oil & wax')],
            color: [colorChoice('Walnut', '#6B4226'), colorChoice('Charcoal chairs', '#3B3B3B')]
        }
    },
    {
        name: 'Rustic Reclaimed-Pine Farmhouse Table with Benches',
        slug: 'rustic-reclaimed-pine-farmhouse-table-with-benches',
        category: 'table-and-chair',
        style: 'Rustic farmhouse',
        kind: 'Dining set',
        designVariant: 'Table with two benches',
        description: 'A long farmhouse table built from reclaimed pine with visible knots and saw marks. Two benches seat a family and keep the look casual and warm.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Reclaimed pine',
        construction: {
            joinery: 'Pocket screws under the top; through-tenon trestle joints',
            frame: 'Plank top with trestle base and matching benches',
            hardware: 'Black steel brackets, lag bolts'
        },
        sizes: [
            size('180 cm', 180, 90, 76, 70),
            size('220 cm', 220, 100, 76, 88, 0)
        ],
        variants: [variant('Table + 2 benches', 4), variant('Table + 1 bench + 2 chairs', 4, 0), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Honey Oak'), choice('Dark Oak')],
            finish: [choice('Hand-rubbed oil & wax'), choice('Satin polyurethane')],
            color: [colorChoice('Weathered grey', '#9A8F80'), colorChoice('Honey', '#B5742F')]
        }
    },
    {
        name: 'Industrial Steel-and-Wood Dining Set',
        slug: 'industrial-steel-and-wood-dining-set',
        category: 'table-and-chair',
        style: 'Industrial loft',
        kind: 'Dining set',
        designVariant: 'Table with four metal-frame chairs',
        description: 'A solid wood top on a powder-coated steel base, paired with metal-frame chairs and wood seats. A durable set for lofts and open-plan kitchens.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Solid acacia',
        construction: {
            joinery: 'Bolted steel base to threaded inserts in the top',
            frame: 'Solid acacia top, welded steel frame, wood seats',
            hardware: 'Powder-coated steel legs, levelling feet'
        },
        sizes: [
            size('150 cm', 150, 85, 75, 60),
            size('180 cm', 180, 90, 75, 72, 0)
        ],
        variants: [variant('Table + 4 chairs', 4), variant('Table + 6 chairs', 6), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Ebony')],
            finish: [choice('Matte lacquer'), choice('Satin polyurethane')],
            color: [colorChoice('Matte black frame', '#090909'), colorChoice('Raw steel frame', '#7A7A7A')]
        }
    },
    {
        name: 'Shaker Cherry Dining Table with Ladder-Back Chairs',
        slug: 'shaker-cherry-dining-table-with-ladder-back-chairs',
        category: 'table-and-chair',
        style: 'Shaker (classic)',
        kind: 'Dining set',
        designVariant: 'Table with six ladder-back chairs',
        description: 'Plain, well-proportioned cherry table with tapered legs and six ladder-back chairs. The joinery is the decoration, in the Shaker tradition.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'American cherry',
        construction: {
            joinery: 'Mortise-and-tenon aprons; ladder-back chairs with pinned joints',
            frame: 'Solid cherry top with breadboard ends; rush or woven seats',
            hardware: 'Wood cleats for the top, no metal fasteners showing'
        },
        sizes: [
            size('180 cm', 180, 100, 76, 92),
            size('210 cm', 210, 100, 76, 104, 0)
        ],
        variants: [variant('Table + 6 chairs', 6), variant('Table + 4 chairs', 4), variant('Table only', 0)],
        options: {
            stain: [choice('Natural Cherry'), choice('Dark Cherry'), choice('Walnut')],
            finish: [choice('Hand-rubbed oil & wax'), choice('Satin polyurethane')],
            color: [colorChoice('Natural cherry', '#B5654A'), colorChoice('Cream chairs', '#F0EAD9')]
        }
    },
    {
        name: 'Minimalist Ash Extendable Dining Table',
        slug: 'minimalist-ash-extendable-dining-table',
        category: 'table-and-chair',
        style: 'Minimalist',
        kind: 'Extendable dining table',
        designVariant: 'Table with four chairs',
        description: 'A pale ash table with a hidden extension leaf, so one piece works for daily meals and guests. Clean edges and slim legs keep the room uncluttered.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'White ash',
        construction: {
            joinery: 'Hidden extension mechanism with guide rails',
            frame: 'Ash top with extension leaf, slim solid legs',
            hardware: 'Steel extension runners'
        },
        sizes: [
            size('Closed 140 cm', 140, 85, 75, 48),
            size('Extended 180 cm', 180, 85, 75, 56, 0)
        ],
        variants: [variant('Table + 4 chairs', 4), variant('Table + 2 chairs', 2), variant('Table only', 0)],
        options: {
            stain: [choice('Natural Ash'), choice('Smoked Ash')],
            finish: [choice('Matte lacquer'), choice('Hand-rubbed oil & wax')],
            color: [colorChoice('Natural ash', '#D9C9AE'), colorChoice('Off-white', '#F2EDE4')]
        }
    },
    {
        name: 'Japandi Oak Low Table Set',
        slug: 'japandi-oak-low-table-set',
        category: 'table-and-chair',
        style: 'Japandi',
        kind: 'Low dining table set',
        designVariant: 'Low table with two cushioned chairs',
        description: 'A low oak table with cushioned chairs for floor-level dining. Quiet proportions and natural finishes blend Scandinavian and Japanese design.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'White oak',
        construction: {
            joinery: 'Hand-cut through-tenons on the legs',
            frame: 'Solid white oak top, low solid legs, cushioned seats',
            hardware: 'No visible hardware'
        },
        sizes: [
            size('140 cm', 140, 80, 40, 35),
            size('160 cm', 160, 90, 40, 42, 0)
        ],
        variants: [variant('Table + 2 cushioned chairs', 2), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Light Smoke')],
            finish: [choice('Hand-rubbed oil & wax'), choice('Matte lacquer')],
            color: [colorChoice('Stone grey cushions', '#9A9A9A'), colorChoice('Natural oak', '#D8B98A')]
        }
    },
    {
        name: 'Classic Mahogany Writing Desk with Upholstered Chair',
        slug: 'classic-mahogany-writing-desk-with-upholstered-chair',
        category: 'table-and-chair',
        style: 'Classic',
        kind: 'Writing desk and chair',
        designVariant: 'Desk with leather-seat chair',
        description: 'A traditional mahogany writing desk with a leather-topped writing surface and a matching upholstered chair. Built for letters, study and home office work.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Solid mahogany',
        construction: {
            joinery: 'Drawer dovetails; mortise-and-tenon frame',
            frame: 'Mahogany carcass with leather writing surface, upholstered chair',
            hardware: 'Brass pulls and drawer locks'
        },
        sizes: [
            size('120 cm', 120, 60, 76, 38),
            size('140 cm', 140, 65, 76, 46, 0)
        ],
        variants: [variant('Desk + chair', 1), variant('Desk only', 0, 0)],
        options: {
            stain: [choice('Dark Mahogany'), choice('Ebony')],
            finish: [choice('High-gloss lacquer'), choice('Satin polyurethane')],
            color: [colorChoice('Black leather chair', '#1E1E1E'), colorChoice('Tan leather chair', '#B98A5A')]
        }
    },
    {
        name: 'Mid-Century Teak Sit-Stand Desk with Stool',
        slug: 'mid-century-teak-sit-stand-desk-with-stool',
        category: 'table-and-chair',
        style: 'Mid-century',
        kind: 'Standing desk and stool',
        designVariant: 'Sit-stand desk with stool',
        description: 'A teak-veneer desk on a height-adjustable frame, with a tall stool for working standing or seated. Tapered legs keep the mid-century look.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Teak veneer on plywood core',
        construction: {
            joinery: 'Veneered panels on a plywood core, edge-banded',
            frame: 'Teak-veneer top, tapered legs, height-adjustable frame',
            hardware: 'Electric height-adjust motor and memory controller'
        },
        sizes: [
            size('120 cm (height 72–118 cm)', 120, 60, 118, 40),
            size('140 cm (height 72–118 cm)', 140, 70, 118, 48, 0)
        ],
        variants: [variant('Desk + stool', 1), variant('Desk only', 0)],
        options: {
            stain: [choice('Natural Teak'), choice('Dark Teak')],
            finish: [choice('Matte lacquer'), choice('Satin polyurethane')],
            color: [colorChoice('Black stool', '#090909'), colorChoice('Oak stool', '#C8955C')]
        }
    },
    {
        name: 'Montessori Birch Kids Activity Table with Two Chairs',
        slug: 'montessori-birch-kids-activity-table-with-two-chairs',
        category: 'table-and-chair',
        style: 'Montessori-inspired',
        kind: 'Kids table and chairs',
        designVariant: 'Table with two chairs',
        description: 'A child-height birch table and two chairs with rounded corners and a non-toxic finish. Sized for drawing, puzzles and snacks.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Birch plywood',
        construction: {
            joinery: 'Dowelled and glued joints with rounded edges',
            frame: 'Birch plywood top, four legs, two stackable chairs',
            hardware: 'Felt pads on all feet'
        },
        sizes: [
            size('80 x 60 cm', 80, 60, 52, 12),
            size('100 x 70 cm', 100, 70, 55, 16, 0)
        ],
        variants: [variant('Table + 2 chairs', 2), variant('Table + 4 chairs', 4), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Honey')],
            finish: [choice('Water-based satin varnish'), choice('Matte paint')],
            color: [colorChoice('Sage green', '#9CAF88'), colorChoice('Sunny yellow', '#E8C547'), colorChoice('Natural birch', '#E2C799')]
        }
    },
    {
        name: 'Industrial Bistro Pub Table with Two Stools',
        slug: 'industrial-bistro-pub-table-with-two-stools',
        category: 'table-and-chair',
        style: 'Industrial bistro',
        kind: 'Bar table and stools',
        designVariant: 'Pub table with two bar stools',
        description: 'A tall reclaimed-oak pub table on a black steel base, with two bar stools. Fits a kitchen counter, a balcony or a small corner.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Reclaimed oak top',
        construction: {
            joinery: 'Bolted top-to-base connection',
            frame: 'Reclaimed oak top, steel pedestal base, steel-frame stools with wood seats',
            hardware: 'Bolted footrings, threaded inserts'
        },
        sizes: [
            size('Square 70 cm', 70, 70, 105, 30),
            size('Round 80 cm', 80, 80, 105, 36, 0)
        ],
        variants: [variant('Table + 2 stools', 2), variant('Table + 4 stools', 4, 0), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Dark Oak')],
            finish: [choice('Matte lacquer'), choice('Hand-rubbed oil & wax')],
            color: [colorChoice('Matte black base', '#090909'), colorChoice('Antique bronze base', '#4A3F35')]
        }
    },
    {
        name: 'Coastal Whitewashed Breakfast Nook Set with Bench',
        slug: 'coastal-whitewashed-breakfast-nook-set-with-bench',
        category: 'table-and-chair',
        style: 'Coastal',
        kind: 'Breakfast nook set',
        designVariant: 'Table with bench and two chairs',
        description: 'A whitewashed pine table with a bench against the wall and two chairs. Soft, light finishes suit breakfast nooks and beach-house kitchens.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Solid pine',
        construction: {
            joinery: 'Mortise-and-tenon frame; dowelled chair joints',
            frame: 'Solid pine top, bench and chairs with slatted backs',
            hardware: 'Wall-safe bench brackets'
        },
        sizes: [
            size('120 x 80 cm', 120, 80, 75, 44),
            size('140 x 85 cm', 140, 85, 75, 52, 0)
        ],
        variants: [variant('Table + bench + 2 chairs', 4), variant('Table + bench only', 3), variant('Table only', 0)],
        options: {
            stain: [choice('Whitewash'), choice('Natural'), choice('Grey wash')],
            finish: [choice('Matte paint'), choice('Satin polyurethane')],
            color: [colorChoice('White', '#F2EDE4'), colorChoice('Sea grey', '#8FA3A8'), colorChoice('Sand', '#D7C7A7')]
        }
    },
    {
        name: 'Bohemian Rattan and Teak Outdoor Dining Set',
        slug: 'bohemian-rattan-and-teak-outdoor-dining-set',
        category: 'table-and-chair',
        style: 'Bohemian',
        kind: 'Outdoor dining set',
        designVariant: 'Table with four rattan chairs',
        description: 'A teak table with hand-woven rattan chairs for patios and gardens. Weather-resistant materials and a relaxed, layered look.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Teak',
        construction: {
            joinery: 'Mortise-and-tenon teak frame, stainless screws',
            frame: 'Solid teak top, rattan-woven chair backs and seats',
            hardware: 'Stainless steel fixings'
        },
        sizes: [
            size('150 x 90 cm', 150, 90, 75, 55),
            size('180 x 100 cm', 180, 100, 75, 68, 0)
        ],
        variants: [variant('Table + 4 chairs', 4), variant('Table + 6 chairs', 6), variant('Table only', 0)],
        options: {
            stain: [choice('Natural teak'), choice('Honey teak'), choice('Weathered grey')],
            finish: [choice('Teak oil'), choice('Marine varnish')],
            color: [colorChoice('Natural rattan', '#C8A97E'), colorChoice('Espresso rattan', '#5A3825')]
        }
    },
    {
        name: 'Art Deco Mahogany Card Table Set',
        slug: 'art-deco-mahogany-card-table-set',
        category: 'table-and-chair',
        style: 'Art Deco',
        kind: 'Card table and chairs',
        designVariant: 'Card table with two chairs',
        description: 'A mahogany card table with a lacquered top and a stepped, geometric edge, with two matching chairs. Built for games and small gatherings.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Mahogany veneer on hardwood core',
        construction: {
            joinery: 'Veneered top on hardwood core; mortise-and-tenon chair frames',
            frame: 'Stepped card table top, slim tapered legs, upholstered chairs',
            hardware: 'Brass fold-out mechanism'
        },
        sizes: [
            size('90 x 90 cm', 90, 90, 76, 34),
            size('100 x 100 cm', 100, 100, 76, 40, 0)
        ],
        variants: [variant('Table + 2 chairs', 2), variant('Table + 4 chairs', 4, 0), variant('Table only', 0)],
        options: {
            stain: [choice('Dark Mahogany'), choice('Ebony')],
            finish: [choice('High-gloss lacquer'), choice('Matte lacquer')],
            color: [colorChoice('Black lacquer', '#090909'), colorChoice('Gold accent', '#B8923A')]
        }
    },
    {
        name: 'Craftsman Quarter-Sawn Oak Workstation with Stool',
        slug: 'craftsman-quarter-sawn-oak-workstation-with-stool',
        category: 'table-and-chair',
        style: 'Craftsman',
        kind: 'Workstation and stool',
        designVariant: 'Workstation table with adjustable stool',
        description: 'A quarter-sawn oak workstation with a wide top and a solid stool. Exposed joinery and a hand-rubbed finish suit craft rooms and studios.',
        published: false,
        ...PLACEHOLDER_PRICE,
        images: { ...NO_PHOTOS },
        woodSpecies: 'Quarter-sawn white oak',
        construction: {
            joinery: 'Exposed through-tenons; drawbored mortise-and-tenon joints',
            frame: 'Quarter-sawn oak top, solid legs, solid stool',
            hardware: 'Wrought-iron-style pulls, no visible screws'
        },
        sizes: [
            size('120 x 60 cm', 120, 60, 75, 36),
            size('150 x 70 cm', 150, 70, 75, 44, 0)
        ],
        variants: [variant('Table + stool', 1), variant('Table + 2 stools', 2, 0), variant('Table only', 0)],
        options: {
            stain: [choice('Natural'), choice('Honey Oak'), choice('Fumed Oak')],
            finish: [choice('Hand-rubbed oil & wax'), choice('Satin polyurethane')],
            color: [colorChoice('Fumed oak', '#6E5C4B'), colorChoice('Natural oak', '#C8955C')]
        }
    }
]
