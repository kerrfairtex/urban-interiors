// The 100% wood collection: 112 products across the 15 categories. Every part is wood
// (wooden joints, pegs, knobs, runners, hinges and latches); no metal, glass, fabric, cushions
// or rattan, and the options are wood-only too. Each photo was checked to show the whole piece,
// all wood, nothing in front of it.
// Photos: museum open access (The Met, Cleveland Museum of Art; CC0 public domain) where no
// clean modern photo exists, and Pixabay (free commercial licence). They show the design;
// every piece is built to order in the Philippine hardwood listed. Sources: ../seed-photo-sources.md.
// Row: [category, name, kind, style, wood, base price (PHP), description, photo source, black-and-white photo]

const ROWS = [
    ["sofa", "Weathered Slatted Two-Seat Settee", "Wooden settee", "Rustic", "Yakal", 32000, "A two-seat settee with a slatted back and seat and flat arms, left in a soft weathered grey.", "pixabay", false],
    ["sofa", "Slatted Back Two-Seat Settee", "Wooden settee", "Classic", "Acacia", 30000, "A two-seat settee with a tall slatted back, rolled arm rests and square legs, in warm natural acacia.", "pixabay", false],
    ["sofa", "High-Back Paneled Settle", "Settle", "Farmhouse", "Gmelina", 45000, "A high-back settle with a tall paneled back and shaped sides that keep out drafts, in honey-toned wood.", "met", false],
    ["sofa", "Linenfold Carved Settle", "Settle", "Gothic", "Narra", 78000, "A long settle with linenfold-carved back and base panels and a lift-up seat for storage.", "met", false],
    ["sofa", "Comb-Back Spindle Settee", "Windsor settee", "Windsor", "Mahogany", 42000, "A two-seat Windsor settee with a tall comb back of turned spindles over a curved arm rail and splayed legs.", "met", true],
    ["sofa", "Four-Back Windsor Settee", "Windsor settee", "Windsor", "Mahogany", 52000, "A long settee with four arched spindle backs in a row, a saddle seat and turned, stretchered legs.", "met", true],
    ["sofa", "Low-Back Spindle Settee", "Windsor settee", "Windsor", "Narra", 46000, "A long settee with a low curved rail on short spindles, a wide plank seat and turned legs.", "met", true],
    ["sofa", "Carved Cassapanca Settle", "Settle", "Renaissance", "Narra", 88000, "A carved chest-settle with a paneled back, scrolled arms and a storage seat on a plinth base.", "met", true],
    ["sofa", "Three-Rail Wooden Daybed", "Daybed", "Chinese classical", "Narra", 65000, "A low daybed with solid rails on three sides, a broad seat and hoof-shaped feet, joined without nails.", "met", true],
    ["tv-console", "Low Recessed-Leg Console Bench", "Long low table", "Chinese classical", "Narra", 38000, "A long, low piece with everted ends and recessed legs, for a TV, plants or display.", "cleveland", false],
    ["bed", "Carved Panel Double Bed", "Bed", "Victorian", "Gmelina", 72000, "A tall double bed with a carved crest, turned posts and paneled head and foot boards.", "met", false],
    ["bed", "Rustic Plank Low Bed", "Low bed", "Rustic", "Acacia", 36000, "A low plank bed on short turned legs, made of wide boards with a simple raised head end.", "met", false],
    ["bed", "Rounded Rocking Cradle", "Cradle", "Folk", "Mahogany", 19000, "A small round-ended cradle on low rockers with turned knobs at each corner.", "met", false],
    ["bed", "Carved Rocking Cradle", "Cradle", "Classic", "Narra", 28000, "A paneled rocking cradle with a tall carved headboard and turned corner posts.", "met", false],
    ["bed", "Hooded Wooden Cradle", "Cradle", "Folk", "Mahogany", 22000, "A deep wooden cradle with a hooded head end and sloping sides on short rockers.", "met", false],
    ["bed", "Spindle-Gallery Panel Bed", "Bed", "Aesthetic", "Narra", 80000, "A double bed with tall paneled ends topped by spindle galleries and turned finials.", "met", true],
    ["nightstand", "Gallery-Top Nightstand with Drawer", "Nightstand", "Shaker", "Gmelina", 14500, "A small stand with a back gallery, a slide-out top drawer, a second drawer and an open shelf below.", "met", false],
    ["nightstand", "Tripod Candle Stand", "Candle stand", "Shaker", "Mahogany", 9500, "A rectangular-top stand on a slim turned column and three spider legs.", "met", false],
    ["nightstand", "Round Spider-Leg Side Stand", "Side stand", "Shaker", "Mahogany", 9000, "A round-top side stand on a tapered column with three curved spider legs.", "met", false],
    ["nightstand", "Shaker One-Drawer Nightstand", "Nightstand", "Shaker", "Mahogany", 13500, "A plain nightstand with one drawer and a wooden knob on four slender tapered legs.", "met", false],
    ["nightstand", "Tripod Stand with Drawer", "Nightstand", "Shaker", "Mahogany", 12500, "A rimmed-top stand with a small under-drawer on a turned column and three curved legs.", "met", false],
    ["nightstand", "Gallery Washstand", "Washstand", "Country", "Acacia", 13000, "A bedside washstand with a high back gallery, a cut-out top and a low shelf.", "met", false],
    ["nightstand", "Recessed-Leg Side Table", "Side table", "Chinese classical", "Narra", 16000, "A small side table with a shaped apron and splayed recessed legs, joined without nails.", "cleveland", false],
    ["nightstand", "Square Corner Table", "Side table", "Chinese classical", "Narra", 15000, "A square side table with a waisted top, straight legs and double stretchers on each side.", "cleveland", false],
    ["dresser", "Geometric Moulded Chest of Drawers", "Chest of drawers", "Jacobean", "Narra", 68000, "A four-drawer chest with raised geometric mouldings, turned drawer knobs and ball feet.", "met", false],
    ["dresser", "Paneled Chest with Doors and Drawers", "Chest of drawers", "Jacobean", "Narra", 72000, "A chest with two paneled doors above two long drawers, trimmed with split spindles.", "met", false],
    ["dresser", "Tulip-Carved Chest with Drawers", "Chest with drawers", "Folk", "Acacia", 62000, "A lift-lid chest over two drawers, carved all over with tulips and leaves, with wooden knobs.", "met", false],
    ["dresser", "Carved Two-Drawer Chest", "Chest with drawers", "Folk", "Mahogany", 60000, "A lift-lid chest over two drawers with carved panels and turned wooden knobs.", "met", false],
    ["dresser", "Diamond-Panel Chest with Drawers", "Chest with drawers", "Jacobean", "Narra", 64000, "A chest with diamond-moulded upper panels over two drawers, with split-spindle trim.", "met", false],
    ["dresser", "Carved Panel Chest of Drawers", "Chest of drawers", "Folk", "Acacia", 56000, "A three-panel carved front over two drawers on square stile feet.", "met", false],
    ["dresser", "Tall Cupboard over Four Drawers", "Tall chest", "Country", "Gmelina", 58000, "A tall piece with a two-door cupboard on top and four graduated drawers below.", "met", false],
    ["dresser", "Painted Lift-Lid Blanket Chest", "Blanket chest", "Country", "Gmelina", 26000, "A lift-lid blanket chest with one drawer and a bracket base, painted in soft blue.", "met", false],
    ["dresser", "Octagon-Panel Chest over Drawers", "Chest with drawers", "Jacobean", "Narra", 66000, "A long chest with octagon and cross mouldings over a row of drawers, on ball feet.", "cleveland", false],
    ["dresser", "Flower-Carved Lift-Lid Chest", "Chest", "Folk", "Mahogany", 48000, "A three-panel chest carved with flowers and vines, on stile feet.", "met", false],
    ["ward-robe", "Carved Two-Door Armoire", "Armoire", "French provincial", "Narra", 110000, "A tall armoire with an arched carved crest and two long doors with carved medallions.", "met", false],
    ["ward-robe", "Raised-Panel Two-Door Wardrobe", "Wardrobe", "Baroque", "Narra", 98000, "A two-door wardrobe with rows of raised panels, a deep cornice and short block feet.", "met", false],
    ["ward-robe", "Fruit-Carved Painted Wardrobe", "Wardrobe", "Baroque", "Mahogany", 105000, "A two-door wardrobe with doors carved in deep fruit garlands, finished in a grey wash.", "met", false],
    ["ward-robe", "Fruit-Carved Low Wardrobe", "Wardrobe", "Baroque", "Narra", 92000, "A low two-door wardrobe with arched doors carved in fruit garlands, on bun feet.", "met", false],
    ["ward-robe", "Cupboard over Drawer Cabinet", "Cupboard", "Country", "Mahogany", 42000, "A small cabinet with a top cupboard on turned columns over a paneled door and a drawer.", "met", false],
    ["ward-robe", "Turned-Column Press Cupboard", "Press cupboard", "Jacobean", "Narra", 88000, "A two-tier cupboard with turned columns, carved panels and a paneled lower door.", "met", false],
    ["ward-robe", "Arched-Panel Carved Cupboard", "Cupboard", "Renaissance", "Narra", 96000, "A wide two-door cupboard with arched, ridged door panels and carved rails, on lion-paw feet.", "cleveland", false],
    ["ward-robe", "Rustic Cupboard on Legs", "Cupboard", "Rustic", "Acacia", 54000, "A two-door cupboard with plain panels and a carved apron on four tall legs.", "met", false],
    ["shoe-rack", "Sixteen-Cubby Shoe Organizer", "Shoe cubby", "Rustic", "Pine-look gmelina", 9500, "An open box with sixteen square cubbies, one pair of shoes in each, to stand or hang on a wall.", "pixabay", false],
    ["shelf", "Plain Floating Wall Shelf", "Wall shelf", "Minimalist", "Mahogany", 4500, "A plain wall shelf with a moulded edge, hung on hidden wooden cleats.", "pixabay", false],
    ["shelf", "Tall Open Bookcase", "Bookcase", "Classic", "Narra", 48000, "A tall open bookcase with four shelves behind slim frame bars, on bun feet.", "met", true],
    ["shelf", "Gothic Arch Bookcase", "Bookcase", "Gothic revival", "Narra", 95000, "A tall bookcase with pointed Gothic arches over open shelves and paneled cupboards below.", "met", false],
    ["shelf", "Carved Gothic Arch Bookcase", "Bookcase", "Gothic revival", "Narra", 110000, "A tall bookcase with Gothic arches above and leaf-carved cupboard doors below.", "met", false],
    ["shelf", "Scalloped Corner Shelf", "Corner shelf", "Classic", "Mahogany", 16000, "A five-tier corner shelf with scalloped sides that step up to a point.", "met", true],
    ["tv-console", "Six-Drawer Low Counter Console", "Low console", "Shaker", "Mahogany", 52000, "A long, low console with six drawers and wooden knobs, plain enough for any room.", "met", false],
    ["tv-console", "Tracery-Panel Low Chest", "Low chest", "Gothic", "Narra", 46000, "A low chest with Gothic tracery carved between two plain front panels, on a moulded plinth.", "cleveland", false],
    ["tv-console", "Carved Chest over Two Drawers", "Low chest", "Folk", "Acacia", 50000, "A carved lift-lid chest over two drawers on square feet.", "cleveland", false],
    ["tv-console", "Figure-Carved Low Chest", "Low chest", "Renaissance", "Narra", 68000, "A low chest with a carved central panel framed by carved figures, on a moulded base.", "cleveland", false],
    ["tv-console", "Lozenge-Panel Low Chest", "Low chest", "Renaissance", "Mahogany", 52000, "A wide low chest with two lozenge-panel fronts on a stepped plinth base.", "cleveland", false],
    ["tv-console", "Herringbone-Carved Low Chest", "Low chest", "Renaissance", "Narra", 48000, "A long low chest carved in a herringbone pattern on a moulded base.", "cleveland", false],
    ["tv-console", "Everted-End Altar Console", "Console table", "Chinese classical", "Narra", 58000, "A long console with upturned ends, an openwork end panel and recessed legs.", "cleveland", false],
    ["tv-console", "Long Everted-End Console Table", "Console table", "Chinese classical", "Narra", 62000, "An extra-long console with upturned ends and carved end panels.", "met", false],
    ["tv-console", "Medallion-Carved Long Chest", "Low chest", "Renaissance", "Narra", 64000, "A long low chest carved with medallions and scrolls on lion-paw feet.", "cleveland", false],
    ["table-and-chair", "Five-Slat Dining Chair", "Dining chair", "Classic", "Mahogany", 7500, "A dining chair with five tall back slats, a solid seat and square legs with stretchers.", "pixabay", false],
    ["table-and-chair", "Solid Panel Side Chair", "Side chair", "Modern", "Narra", 8500, "A modern side chair with a solid panel back and seat on slim square legs.", "pixabay", false],
    ["table-and-chair", "Spindle-Back Rocking Chair", "Rocking chair", "Classic", "Gmelina", 14500, "A light rocking chair with a spindle back, flat arms and long curved rockers.", "pixabay", false],
    ["table-and-chair", "Spindle-Back Windsor Chair", "Windsor chair", "Windsor", "Acacia", 9500, "A Windsor chair with turned spindles under a curved top rail, a saddle seat and turned legs.", "pixabay", false],
    ["table-and-chair", "Rustic Slat-Seat Chair", "Chair", "Rustic", "Acacia", 6500, "A sturdy chair with a slatted seat, a cut-out top rail and a low stretcher.", "pixabay", false],
    ["table-and-chair", "Carved-Back Armchair", "Armchair", "Rustic", "Acacia", 12500, "A chunky armchair with a carved leaf back panel, flat arms and thick square legs.", "pixabay", false],
    ["table-and-chair", "Light Slat-Back Chair", "Dining chair", "Classic", "Gmelina", 7000, "A light-toned dining chair with five back slats and a contoured solid seat.", "pixabay", false],
    ["table-and-chair", "Set of Three X-Frame Curule Chairs", "Armchair", "Renaissance", "Mahogany", 42000, "An X-frame armchair with curved legs, a carved back rail and a solid seat.", "pixabay", false],
    ["table-and-chair", "Carved Tree-Trunk Chair", "Stump chair", "Rustic", "Acacia", 18000, "A chair carved from one tree trunk, with a rounded back and the natural bark texture left on.", "pixabay", false],
    ["table-and-chair", "Sculptural Peg-Joint Chair", "Chair", "Arts and crafts", "Gmelina", 13500, "A sculptural chair with a tall backboard, through-tenons held with wooden pegs, and cut-out legs.", "pixabay", false],
    ["dining-room-sets", "Long Trestle Dining Table", "Dining table", "Shaker", "Gmelina", 52000, "A long, plain trestle table with two shaped feet and a single stretcher.", "met", false],
    ["dining-room-sets", "D-End Extending Dining Table", "Dining table", "Classic", "Mahogany", 68000, "A long table with two D-shaped ends and a center section on slim tapered legs.", "met", false],
    ["dining-room-sets", "Drop-Leaf Dining Table", "Dining table", "Classic", "Mahogany", 42000, "A drop-leaf table on cabriole legs with pad feet; the leaves fold down to save space.", "met", false],
    ["dining-room-sets", "Gateleg Dining Table", "Dining table", "Jacobean", "Narra", 46000, "An oval gateleg table with turned legs and stretchers and a small drawer.", "met", false],
    ["dining-room-sets", "Oval Splay-Leg Table", "Dining table", "Country", "Acacia", 32000, "A small oval table on splayed turned legs with box stretchers.", "met", false],
    ["dining-room-sets", "Gateleg Table with Drawer", "Dining table", "Jacobean", "Narra", 48000, "A dark gateleg table with turned legs, swing-out supports and an end drawer.", "met", false],
    ["dining-room-sets", "Painted Gateleg Table", "Dining table", "Jacobean", "Gmelina", 44000, "An oval gateleg table with turned legs, painted in a deep green-black.", "met", false],
    ["dining-room-sets", "Red Gateleg Table", "Dining table", "Jacobean", "Gmelina", 44000, "An oval gateleg table with bold turned legs, finished in an aged red.", "met", false],
    ["dining-room-sets", "Large Oval Gateleg Table", "Dining table", "Jacobean", "Narra", 56000, "A large oval gateleg table with slim turned legs and a frieze drawer.", "met", false],
    ["buffet-and-sideboard", "Carved Two-Tier Buffet", "Buffet", "Renaissance", "Narra", 98000, "A two-tier buffet with carved friezes and gadrooned bands, on a plinth base.", "met", false],
    ["buffet-and-sideboard", "Bulbous-Leg Court Cupboard", "Court cupboard", "Elizabethan", "Narra", 92000, "A court cupboard with a carved upper cabinet, cup-and-cover supports and an open lower shelf.", "met", false],
    ["buffet-and-sideboard", "Spindle Court Cupboard", "Court cupboard", "Jacobean", "Narra", 86000, "A court cupboard with turned pillars, a paneled upper cabinet and an open shelf below.", "met", false],
    ["buffet-and-sideboard", "Cross-Panel Cupboard on Stand", "Cupboard on stand", "Jacobean", "Mahogany", 72000, "An upper cupboard with a cross-moulded door on a stand with spiral-turned legs and a shelf.", "met", false],
    ["buffet-and-sideboard", "Spindle-Trim Cupboard over Drawers", "Sideboard", "Jacobean", "Narra", 84000, "A cupboard with turned pillars and split-spindle trim over three long drawers.", "met", false],
    ["buffet-and-sideboard", "Figure-Carved Two-Tier Cupboard", "Sideboard", "Renaissance", "Narra", 120000, "A tall two-tier cupboard with carved figures between paneled doors and a deep cornice.", "met", false],
    ["buffet-and-sideboard", "Octagon-Panel Cabinet on Ball Feet", "Cabinet", "Jacobean", "Narra", 68000, "A cabinet with an octagon-moulded door, turned split spindles and ball feet.", "met", false],
    ["coffee-table", "Low Kang Coffee Table", "Coffee table", "Chinese classical", "Narra", 24000, "A low rectangular table with short legs and a fretwork stretcher, joined without nails.", "cleveland", false],
    ["coffee-table", "Scroll-End Low Table", "Coffee table", "Chinese classical", "Narra", 22000, "A solid low table whose ends curl under into scrolls, made from thick boards.", "met", true],
    ["coffee-table", "Rustic Plank Side Table", "Side table", "Rustic", "Acacia", 9000, "A small square side table with a plank top and plain square legs.", "pixabay", false],
    ["coffee-table", "Tray-Top Tea Table", "Tea table", "Queen Anne", "Mahogany", 28000, "A tea table with a raised tray edge on slender cabriole legs.", "met", false],
    ["coffee-table", "Oval Tavern Table", "Tea table", "Country", "Acacia", 19000, "An oval-top tavern table on turned legs with box stretchers.", "met", false],
    ["coffee-table", "Tilt-Top Tea Table", "Tea table", "Classic", "Mahogany", 21000, "A round tilt-top table on a turned column and three curved legs.", "met", false],
    ["coffee-table", "Round Tilt-Top Table", "Tea table", "Classic", "Mahogany", 23000, "A round tilt-top table with a deep-figured top on a turned pillar and tripod base.", "met", false],
    ["coffee-table", "Two-Tone Round Candle Table", "Side table", "Shaker", "Mahogany", 12500, "A small round table with a two-tone top on a slim column and three spider legs.", "met", false],
    ["coffee-table", "Turned-Leg Drop-Leaf Table", "Side table", "Jacobean", "Narra", 26000, "A small drop-leaf table with a shaped apron and bold turned legs and stretchers.", "met", false],
    ["coffee-table", "Pie-Crust Tilt-Top Table", "Tea table", "Chippendale", "Mahogany", 34000, "A tilt-top tea table with a scalloped pie-crust edge on a carved pillar and claw feet.", "met", false],
    ["desk", "Slim-Leg Writing Table", "Writing table", "Chinese classical", "Narra", 42000, "A writing table with a scalloped apron, slender round legs and long stretchers.", "cleveland", false],
    ["desk", "Fretwork Apron Writing Desk", "Writing table", "Chinese classical", "Narra", 46000, "A writing table with a fretwork band under the top on straight square legs.", "cleveland", false],
    ["desk", "Recessed-Leg Painting Desk", "Writing table", "Chinese classical", "Narra", 48000, "A long, light painting table with recessed legs and double side stretchers.", "met", false],
    ["desk", "Turned-Leg Desk with Drawer", "Writing table", "Jacobean", "Narra", 38000, "A writing table with one long drawer on spiral-turned legs and stretchers.", "met", false],
    ["desk", "Trestle Writing Table", "Writing table", "Shaker", "Gmelina", 30000, "A plain trestle writing table with shaped feet and a drawer under the top.", "met", true],
    ["bench", "Slatted Garden Bench", "Garden bench", "Classic", "Yakal", 19500, "A long garden bench with a slatted back and seat and shaped arms.", "pixabay", false],
    ["bench", "Painted Garden Bench", "Garden bench", "Classic", "Yakal", 19500, "A slatted garden bench with a curved back and arms, painted green.", "pixabay", false],
    ["bench", "Thick Plank Bench", "Bench", "Minimalist", "Acacia", 14000, "A simple bench of thick planks: one wide seat on two solid slab legs.", "pixabay", false],
    ["bench", "Half-Log Bench", "Bench", "Rustic", "Acacia", 9500, "A low bench made from a split log set on two short round log legs.", "pixabay", false],
    ["bench", "Weathered Slab Bench", "Bench", "Rustic", "Molave", 16500, "A heavy slab bench on two thick legs, left to weather to a silver grey.", "pixabay", false],
    ["bench", "Lattice-Back Garden Bench", "Garden bench", "Classic", "Yakal", 34000, "A garden bench with a tall curved lattice back, scrolled arms and a slatted seat.", "pixabay", false],
    ["bench", "Cut-Out Back Bench", "Garden bench", "Folk", "Acacia", 22000, "A long bench with a cut-out pattern in the back rail and turned front legs.", "pixabay", false],
    ["bench", "Rustic Plank Garden Bench", "Garden bench", "Rustic", "Acacia", 17000, "A long rustic bench with a plank seat and one wide plank for a back rest.", "pixabay", false],
    ["bench", "Long Trestle Bench", "Bench", "Shaker", "Gmelina", 15500, "A long narrow trestle bench on three shaped feet joined by a stretcher.", "met", false],
    ["bench", "Square Stool Pair", "Stools", "Chinese classical", "Narra", 16000, "A pair of square stools with straight legs and humpback stretchers, joined without nails.", "cleveland", false],
    ["doors", "Gothic Tracery Door", "Interior door", "Gothic", "Narra", 58000, "A tall door with pierced Gothic tracery at the top and linenfold-style panels below.", "cleveland", false],
    ["doors", "Carved Lattice Double Door", "Double door", "Mudejar", "Narra", 96000, "A pair of doors carved all over in an interlocking star lattice.", "cleveland", false],
    ["doors", "Carved Twelve-Panel Door", "Interior door", "Renaissance", "Mahogany", 72000, "A tall door with twelve small panels carved with heads and crossed motifs.", "cleveland", false],
    ["doors", "Carved Portrait-Panel Door", "Interior door", "Renaissance", "Mahogany", 72000, "A tall door with rows of carved portrait and leaf panels in a dark finish.", "cleveland", false],
]

// Added later (seed:all-wood-v2): shelves whose photos show books or decor on them.
const ROWS_V2 = [
    ["shelf", "Two-Tier Wooden Display Stand", "Display stand", "Classic", "Narra", 18500, "A low stand with two stepped display tiers on top and two open cubbies below, for books, plants or shoes.", "pixabay", false],
    ["shelf", "Open Cube Bookcase", "Bookcase", "Modern", "Mahogany", 38000, "A wide bookcase of open cubes in staggered sizes, with a solid back and plinth. Books and decor in the photo are not included.", "pixabay", false],
]

// Added later (seed:own-work-v1): pieces made in our own workshop, from our own photos.
// The wood species, joinery and hardware are not stated, so these rows make no "no metal" claim.
const ROWS_OWN = [
    ["bed", "Slatted Wooden Bed Platform", "Bed platform", "Rustic", "Hardwood", 9000, "A low bed platform of closely set wooden slats on a solid frame, shown unfinished before staining.", "own", false, "own-11"],
    ["sofa", "Slatted Wooden Sala Sofa", "Wooden sofa", "Classic", "Hardwood", 14000, "A long three-seater with a tall slatted back, slatted seat and broad flat arms, in a glossy honey finish.", "own", false, "own-13"],
    ["dining-room-sets", "Four-Seater Slat-Back Dining Set", "Dining set", "Classic", "Hardwood", 18000, "A rectangular dining table with four slat-back chairs, finished in glossy honey brown.", "own", false, "own-14"],
    ["buffet-and-sideboard", "Three-Drawer Wooden Buffet Cabinet", "Buffet cabinet", "Classic", "Hardwood", 16000, "A buffet with three drawers over a two-door cupboard, with round wooden knobs.", "own", false, "own-15"],
    ["dining-room-sets", "Green-Accent High-Back Dining Set", "Dining set", "Modern", "Hardwood", 22000, "A four-seater set with tall slat-back chairs, each with a bright green accent stripe, and a matching table.", "own", false, "own-47"],
    ["bed", "Slatted Bed with Under-Bed Drawers", "Bed", "Classic", "Hardwood", 18000, "A queen bed with a slatted headboard, a slatted base and two under-bed drawers, in a deep red-brown gloss.", "own", false, "own-48"],
    ["dining-room-sets", "Dark Six-Seater High-Back Dining Set", "Dining set", "Modern", "Hardwood", 32000, "A dark espresso dining table with six tall slat-back chairs, finished in high gloss.", "own", false, "own-49"],
    ["bed", "Lattice-Headboard Storage Bed", "Bed", "Modern", "Hardwood", 20000, "A bed with an open lattice headboard, a slatted base and two pull-out drawers, shown with a matching nightstand.", "own", false, "own-50"],
    ["doors", "Pyramid-Stud Panel Door", "Interior door", "Modern", "Hardwood", 9500, "A solid door with a column of carved pyramid studs and dark inlaid grooves, in a glossy honey finish.", "own", false, "own-54"],
    ["sofa", "Two-Tone Wooden Sala Set", "Sala set", "Modern", "Hardwood", 28000, "A sala set of a three-seater, two armchairs and a center table, with dark slats against a honey frame.", "own", false, "own-56"],
    ["bed", "Classic Slatted Wooden Bed", "Bed", "Classic", "Hardwood", 12000, "A simple bed with a slatted headboard and a slatted base on square legs, in a red-brown gloss.", "own", false, "own-57"],
    ["sofa", "Natural Slatted Bench Sofa", "Wooden sofa", "Classic", "Hardwood", 12000, "A three-seater bench sofa with an upright slatted back and slatted seat, in a bright natural gloss.", "own", false, "own-59"],
    ["sofa", "Dark Slatted Sala Set", "Sala set", "Classic", "Hardwood", 26000, "A dark sala set of a sofa, two armchairs and a center table with a lower shelf, all with slatted sides.", "own", false, "own-60"],
    ["dining-room-sets", "Space-Saving Curved-Chair Dining Set", "Dining set", "Modern", "Hardwood", 15000, "A rounded table whose curved-back chairs tuck fully underneath to save floor space.", "own", false, "own-61"],
    ["dining-room-sets", "Oval High-Back Dining Set", "Dining set", "Modern", "Hardwood", 26000, "An oval dining table with tall slat-back chairs, in a glossy reddish finish.", "own", false, "own-62"],
    ["dining-room-sets", "Natural Six-Seater Dining Set", "Dining set", "Rustic", "Hardwood", 24000, "A six-seater with a natural-grain table and slat-back chairs on turned legs, in a light clear finish.", "own", false, "own-64"],
    ["bed", "Dark Low Platform Bed", "Bed", "Modern", "Hardwood", 15000, "A low platform bed with a plain panel headboard and slatted base, in a dark espresso finish.", "own", false, "own-65"],
    ["ward-robe", "White Three-Door Wardrobe", "Wardrobe", "Modern", "Hardwood", 22000, "A three-door wardrobe with hanging space, open shelves and two drawers, painted white.", "own", false, "own-66"],
    ["bed", "Blue Bunk Bed with Storage Stairs", "Bunk bed", "Modern", "Hardwood", 28000, "A bunk bed with slatted guard rails and a staircase of storage drawers, painted bright blue with white drawer fronts.", "own", false, "own-68"],
    ["dining-room-sets", "Black-Stripe High-Back Dining Set", "Dining set", "Modern", "Hardwood", 24000, "A four-seater with tall chairs whose backs have a bold black center stripe, and a glossy honey table.", "own", false, "own-70"],
    ["table-and-chair", "High-Back Slat Dining Chair", "Dining chair", "Classic", "Hardwood", 3500, "A tall dining chair with a slatted back and a solid seat, shown being finished in our workshop.", "own", false, "own-12"],
]

const CM_PER_FT = 30.48
const ftFromCm = (cm) => Math.round((cm / CM_PER_FT) * 100) / 100
const roundTo = (n, step = 500) => Math.round(n / step) * step
const slugify = (name) => name.toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

// Size tuples: [name, width, depth, height (cm), weight (kg), extra price (PHP)].
const SIZES = {
    'sofa': [['2-seater', 130, 60, 90, 32, 0], ['3-seater', 180, 60, 90, 42, 6000]],
    'Daybed': [['190 x 90 cm', 200, 95, 75, 55, 0], ['210 x 100 cm', 220, 105, 75, 62, 5000]],
    'bed': [['Queen 160 x 200 cm', 175, 215, 130, 85, 0], ['King 180 x 200 cm', 195, 215, 130, 96, 8000]],
    'Low bed': [['Queen 160 x 200 cm', 170, 210, 45, 60, 0], ['King 180 x 200 cm', 190, 210, 45, 68, 6000]],
    'Cradle': [['Baby 90 x 45 cm mattress', 100, 55, 80, 14, 0]],
    'nightstand': [['50 x 40 x 65 cm', 50, 40, 65, 11, 0], ['60 x 45 x 65 cm', 60, 45, 65, 14, 1500]],
    'Candle stand': [['45 x 35 x 70 cm', 45, 35, 70, 6, 0]],
    'Side stand': [['45 cm round, 70 cm high', 45, 45, 70, 6, 0]],
    'dresser': [['100 x 50 x 95 cm', 100, 50, 95, 48, 0], ['120 x 50 x 95 cm', 120, 50, 95, 56, 5000]],
    'Tall chest': [['90 x 50 x 180 cm', 90, 50, 180, 62, 0]],
    'Blanket chest': [['100 x 45 x 60 cm', 100, 45, 60, 24, 0], ['120 x 45 x 60 cm', 120, 45, 60, 28, 2500]],
    'Chest': [['110 x 50 x 65 cm', 110, 50, 65, 30, 0]],
    'ward-robe': [['120 x 60 x 190 cm', 120, 60, 190, 95, 0], ['150 x 60 x 200 cm', 150, 60, 200, 115, 9000]],
    'Cupboard': [['90 x 45 x 130 cm', 90, 45, 130, 48, 0], ['110 x 50 x 140 cm', 110, 50, 140, 56, 5000]],
    'shoe-rack': [['50 x 25 x 50 cm, 16 cubbies', 50, 25, 50, 8, 0], ['75 x 25 x 75 cm, 25 cubbies', 75, 25, 75, 12, 3000]],
    'shelf': [['90 x 35 x 180 cm', 90, 35, 180, 40, 0], ['120 x 35 x 200 cm', 120, 35, 200, 52, 6000]],
    'Wall shelf': [['90 cm', 90, 20, 10, 3, 0], ['120 cm', 120, 20, 10, 4, 1000]],
    'Display stand': [['80 x 50 x 75 cm', 80, 50, 75, 22, 0], ['100 x 50 x 75 cm', 100, 50, 75, 26, 2500]],
    'Bed platform': [['Queen 160 x 200 cm', 165, 205, 25, 35, 0], ['King 180 x 200 cm', 185, 205, 25, 40, 2000]],
    'Wooden sofa': [['3-seater', 190, 65, 90, 38, 0]],
    'Sala set': [['Sofa + 2 armchairs + center table', 200, 80, 85, 90, 0]],
    'Dining set': [['4-seater 120 x 75 cm', 120, 75, 76, 55, 0], ['6-seater 160 x 85 cm', 160, 85, 76, 75, 6000]],
    'Bunk bed': [['Single over single, 90 x 190 cm', 110, 230, 165, 90, 0]],
    'Dining chair': [['45 x 50 x 105 cm', 45, 50, 105, 7, 0]],
    'Corner shelf': [['5 tiers, 110 cm high', 45, 45, 110, 9, 0]],
    'tv-console': [['160 x 45 x 55 cm', 160, 45, 55, 40, 0], ['200 x 45 x 55 cm', 200, 45, 55, 48, 5000]],
    'Console table': [['180 x 40 x 85 cm', 180, 40, 85, 30, 0], ['220 x 45 x 85 cm', 220, 45, 85, 36, 5000]],
    'Long low table': [['160 x 40 x 45 cm', 160, 40, 45, 20, 0], ['200 x 40 x 45 cm', 200, 40, 45, 25, 3500]],
    'table-and-chair': [['45 x 50 x 95 cm', 45, 50, 95, 7, 0]],
    'Rocking chair': [['60 x 85 x 100 cm', 60, 85, 100, 12, 0]],
    'Armchair': [['60 x 60 x 95 cm', 60, 60, 95, 12, 0]],
    'Stump chair': [['60 x 60 x 85 cm', 60, 60, 85, 30, 0]],
    'dining-room-sets': [['4-seater 150 x 90 cm', 150, 90, 76, 45, 0], ['6-seater 180 x 95 cm', 180, 95, 76, 55, 7000]],
    'buffet-and-sideboard': [['140 x 50 x 110 cm', 140, 50, 110, 70, 0], ['170 x 50 x 110 cm', 170, 50, 110, 82, 6000]],
    'coffee-table': [['110 x 60 x 42 cm', 110, 60, 42, 22, 0], ['130 x 70 x 42 cm', 130, 70, 42, 28, 3000]],
    'Tea table': [['75 x 50 x 70 cm', 75, 50, 70, 14, 0]],
    'Side table': [['50 x 50 x 55 cm', 50, 50, 55, 8, 0]],
    'desk': [['120 x 60 x 76 cm', 120, 60, 76, 30, 0], ['140 x 65 x 76 cm', 140, 65, 76, 36, 3500]],
    'bench': [['120 x 40 x 45 cm', 120, 40, 45, 15, 0], ['160 x 40 x 45 cm', 160, 40, 45, 20, 2500]],
    'Garden bench': [['130 x 60 x 90 cm', 130, 60, 90, 28, 0], ['160 x 60 x 90 cm', 160, 60, 90, 34, 4000]],
    'Stools': [['Pair, 45 x 45 x 48 cm each', 45, 45, 48, 12, 0]],
    'doors': [['80 x 210 cm', 80, 5, 210, 40, 0], ['90 x 210 cm', 90, 5, 210, 45, 2500]],
    'Double door': [['140 x 210 cm (pair)', 140, 5, 210, 75, 0], ['160 x 220 cm (pair)', 160, 5, 220, 85, 6000]],
}
const KIND_SIZE = {
    'Cradle': 'Cradle', 'Daybed': 'Daybed', 'Low bed': 'Low bed', 'Candle stand': 'Candle stand',
    'Side stand': 'Side stand', 'Tall chest': 'Tall chest', 'Blanket chest': 'Blanket chest', 'Chest': 'Chest',
    'Cupboard': 'Cupboard', 'Wall shelf': 'Wall shelf', 'Corner shelf': 'Corner shelf', 'Display stand': 'Display stand', 'Bed platform': 'Bed platform', 'Wooden sofa': 'Wooden sofa', 'Sala set': 'Sala set', 'Dining set': 'Dining set', 'Bunk bed': 'Bunk bed', 'Dining chair': 'Dining chair', 'Console table': 'Console table',
    'Long low table': 'Long low table', 'Rocking chair': 'Rocking chair', 'Armchair': 'Armchair', 'Stump chair': 'Stump chair',
    'Tea table': 'Tea table', 'Garden bench': 'Garden bench', 'Stools': 'Stools', 'Double door': 'Double door'
}
const sizesFor = (category, kind) => {
    if (kind === 'Side table') return category === 'nightstand' ? SIZES.nightstand : SIZES['Side table']
    if (kind === 'Cupboard' && category === 'buffet-and-sideboard') return SIZES['buffet-and-sideboard']
    return SIZES[KIND_SIZE[kind]] || SIZES[category]
}

// Options are wood-only. A function gets the base price.
const VARIANTS = {
    'sofa': [['Plain', 0], ['Hand-carved detail', 6000]],
    'bed': [['Standard', 0], ['With two under-bed drawers', 7000]],
    'Cradle': [['Standard', 0], ['With carved name panel', 2500]],
    'nightstand': [['Standard', 0], ['With an extra drawer', 1800]],
    'dresser': [['Standard', 0], ['Carved drawer fronts', 6000]],
    'ward-robe': [['Standard', 0], ['With two inside drawers', 6500]],
    'shoe-rack': [['Freestanding', 0], ['Wall-hung on a wooden cleat', 500]],
    'shelf': [['Standard', 0], ['With an extra shelf', 1500]],
    'tv-console': [['Standard', 0], ['With a cable cut-out at the back', 800]],
    'table-and-chair': [['One chair', 0], ['Pair of chairs', (p) => roundTo(p * 0.9)]],
    'Set': [['Set of three', 0]],
    'dining-room-sets': [['Table only', 0], ['With 4 matching all-wood chairs', 26000], ['With 6 matching all-wood chairs', 39000]],
    'buffet-and-sideboard': [['Standard', 0], ['Carved upper panels', 8000]],
    'coffee-table': [['Standard', 0], ['With a lower shelf', 1500]],
    'desk': [['Standard', 0], ['With an extra drawer', 2500]],
    'bench': [['One bench', 0], ['Pair of benches', (p) => roundTo(p * 0.9)]],
    'Stools': [['Pair', 0]],
    'Dining set': [['Set as shown', 0], ['With 2 extra chairs', 7000]],
    'Sala set': [['Set as shown', 0], ['With an extra armchair', 5000]],
    'Bunk bed': [['Standard', 0], ['With trundle bed drawer', 4500]],
    'doors': [['Door only', 0], ['With wooden frame and pivot pins', 6500]],
}
const variantsFor = (category, kind, name) =>
    /set of three/i.test(name) ? VARIANTS.Set : VARIANTS[kind] || VARIANTS[category]

const JOINERY = {
    seat: ['Pegged mortise-and-tenon joints throughout', 'Solid {wood} frame and seat', 'No metal: wooden pegs only'],
    case: ['Dovetailed drawers on wooden runners, frame-and-panel case', 'Solid {wood} case, panels and drawers',
        'No metal: turned wooden knobs, wooden hinge pins and turn-latches'],
    table: ['Mortise-and-tenon legs and aprons, top held with wooden buttons', 'Solid {wood} top and base',
        'No metal: wooden pegs only'],
    gateleg: ['Swing-out gate legs on wooden pivot pins, wooden rule joints for the leaves', 'Solid {wood} top and turned base',
        'No metal: wooden pivot pins and pegs'],
    chinese: ['Traditional Chinese joinery: mitred, mortised top frame and hidden tenons, no nails or glue blocks',
        'Solid {wood} throughout', 'No metal'],
    shelf: ['Shelves in sliding dovetail housings, pegged frame', 'Solid {wood} sides and shelves', 'No metal: wooden pegs and cleats'],
    door: ['Pegged mortise-and-tenon frame with floating carved panels', 'Solid {wood} stiles, rails and panels',
        'No metal: wooden pivot pins and a wooden latch'],
    bed: ['Bed rails held with wooden wedges and pegged tenons, solid wooden slats', 'Solid {wood} posts, panels and slats',
        'No metal: wooden wedges and pegs'],
}
const joineryFor = (category, kind, style) => {
    if (/Chinese/.test(style)) return JOINERY.chinese
    if (category === 'doors') return JOINERY.door
    if (category === 'bed') return JOINERY.bed
    if (/gateleg|drop-leaf/i.test(kind) || category === 'dining-room-sets') return JOINERY.gateleg
    if (['sofa', 'table-and-chair', 'bench'].includes(category)) return JOINERY.seat
    if (['shelf', 'shoe-rack'].includes(category)) return JOINERY.shelf
    if (['coffee-table', 'desk'].includes(category) || /table|stand/i.test(kind)) return JOINERY.table
    return JOINERY.case
}

const WOODS = {
    'Narra': { stains: [['Natural Narra', '#A0522D', 0], ['Dark Narra', '#5C2E1A', 1500]] },
    'Mahogany': { stains: [['Natural Mahogany', '#7A3B26', 0], ['Dark Walnut', '#4A2E1C', 1500]] },
    'Acacia': { stains: [['Natural Acacia', '#A0693A', 0], ['Dark Acacia', '#5A3A24', 1200]] },
    'Gmelina': { stains: [['Natural', '#D2AE7A', 0], ['Honey', '#C99A55', 0]] },
    'Pine-look gmelina': { stains: [['Natural', '#D2AE7A', 0], ['Honey', '#C99A55', 0]], species: 'Gmelina' },
    'Yakal': { stains: [['Natural Yakal', '#8A6A48', 0], ['Weathered Grey', '#9A948A', 1000]] },
    'Hardwood': { stains: [['Natural (as shown)', '#B5651D', 0], ['Dark Walnut', '#4A2E1C', 0]] },
    'Molave': { stains: [['Natural Molave', '#A88449', 0], ['Weathered Grey', '#9A948A', 1000]] },
}
const PAINTED = { blue: ['Painted soft blue (as shown)', '#8FB3B5'], green: ['Painted green (as shown)', '#2F6B3A'],
    red: ['Painted aged red (as shown)', '#8B3A2E'], grey: ['Grey wash (as shown)', '#8E918C'],
    'green-black': ['Painted green-black (as shown)', '#2B342C'],
    'bright blue': ['Painted bright blue (as shown)', '#1E9BD7'], white: ['Painted white (as shown)', '#F2F0EA'] }
const paintOf = (desc) => {
    const m = desc.match(/painted (?:in )?(?:a |an )?(?:deep |soft )?(green-black|bright blue|white|blue|green|red)|aged (red)|(grey) wash/i)
    return m ? PAINTED[(m[1] || m[2] || m[3]).toLowerCase()] : null
}
const FINISHES = {
    indoor: [['Hand-rubbed oil', 0, 'Feels like bare wood; re-oil yearly'], ['Satin lacquer', 1500, 'Wipe-clean with a soft sheen']],
    outdoor: [['Teak oil', 0, 'Keeps outdoor wood nourished; re-oil every few months'],
        ['Clear lacquer', 1500, 'Durable clear coat, resists water rings']],
}

const OUTDOOR = (category, kind, wood) => kind === 'Garden bench' || wood === 'Yakal'

const imageNote = (source, bw, species) => source === 'own'
    ? 'Photo shows this design made in our own workshop. Yours is made to order to the size, finish and options you choose below; natural grain and colour vary.'
    : (source === 'pixabay'
    ? 'Photo shows the design.'
    : `Photo shows the original museum piece this design follows${bw ? ' (black-and-white photo)' : ''}.`) +
    ` Yours is handmade to order in solid ${species} with wooden joints only, to the size, stain and finish you choose below; natural grain and colour vary.`

const toLive = ([category, name, kind, style, wood, price, desc, source, bw]) => {
    const species = WOODS[wood].species || wood
    const sizes = sizesFor(category, kind)
    const base = sizes[0]
    const paint = paintOf(desc)
    const stains = paint ? [[paint[0], paint[1], 0], ...WOODS[wood].stains.map(([n, s, p]) => [n.replace(' (as shown)', ''), s, p || 0])] : WOODS[wood].stains
    const finishes = OUTDOOR(category, kind, wood) ? FINISHES.outdoor : FINISHES.indoor
    const own = source === 'own'
    const construction = own ? ['Solid hardwood, made and finished in our own workshop']
        : joineryFor(category, kind, style).map(l => l.replace('{wood}', species.toLowerCase()))
    return {
        productName: name,
        productPrice: price,
        category,
        subcategory: ['new arrival'],
        colors: stains.map(([n, hex]) => ({ name: n, value: hex })),
        width: ftFromCm(base[1]), length: ftFromCm(base[2]), height: ftFromCm(base[3]),
        image: `/products/${own ? 'own-work' : 'all-wood'}/${slugify(name)}.jpg`,
        desc: own ? `${desc} Made of solid hardwood in our own workshop.`
            : `${desc} Made entirely of solid ${species.toLowerCase()}: no metal, glass or fabric.`,
        details: {
            weight: base[4],
            wood: { species, construction },
            size: sizes.map(([n, width, depth, height, weight, extra]) => ({ name: n, price: extra, width, depth, height, weight })),
            variant: variantsFor(category, kind, name).map(([n, p]) => ({ name: n, price: typeof p === 'function' ? p(price) : p })),
            stain: stains.map(([n, swatch, p], i) => ({ name: n, swatch, price: i ? p : 0 })),
            finish: finishes.map(([n, p, note], i) => ({ name: n, price: i ? p : 0, note })),
            style, kind, designVariant: own ? 'Made in our workshop' : '100% wood',
            imageNote: imageNote(source, bw, species.toLowerCase())
        }
    }
}

export const ALL_WOOD_V1 = ROWS.map(toLive)
export const ALL_WOOD_V2 = ROWS_V2.map(toLive)
export const OWN_WORK_V1 = ROWS_OWN.map(toLive)
