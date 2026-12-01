// The workshop photos the gallery starts with (the same ones as the homepage slideshow).
// After the first run the gallery lives in the database and is managed in admin.
export const DEFAULT_GALLERY = [
    ['01', 'Solid wood panelled door standing in the Ka Elton workshop', 'doors'],
    ['02', 'Curved wooden bedside cabinet with open shelves', 'nightstand'],
    ['03', 'Wooden bedside cabinets and shelving units awaiting finishing', 'nightstand'],
    ['04', 'Tall wooden wardrobe frame with open shelves', 'ward-robe'],
    ['05', 'Craftsman fitting a wooden door with decorative inlay', 'doors'],
    ['06', 'Long wooden shoe rack with slatted shelves', 'shoe-rack'],
    ['07', 'Panelled wooden door with a warm varnish finish', 'doors'],
    ['08', 'Craftsman spray-varnishing a wooden door', 'doors'],
    ['09', 'Finished slatted wooden bed frame outside the workshop', 'bed'],
    ['10', 'Live-edge solid wood slabs ready for tabletops', null],
    ['11', 'Craftsmen planing timber boards in the workshop', null],
    ['12', 'Craftsman shaping a timber board at the planer', null],
    ['13', 'Craftsman cutting timber at the workshop saw', null],
    ['14', 'Stacks of timber in the open-air workshop', null],
    ['15', 'Craftsman finishing a long wooden shoe rack', 'shoe-rack'],
    ['17', 'Wooden shoe rack and shelving units in the workshop', 'shoe-rack'],
    ['18', 'Craftsman spray-varnishing a slatted wooden bed frame', 'bed'],
    ['19', 'Craftsman preparing a curved wooden bedside cabinet for finishing', 'nightstand'],
    ['20', 'Craftsman spray-finishing a curved wooden bedside cabinet', 'nightstand'],
    ['21', 'Curved wooden bedside cabinet with open shelves beside a matching side table', 'nightstand'],
    ['22', 'Craftsman varnishing a wooden bed with a panelled headboard', 'bed'],
    ['23', 'Row of new slatted wooden bed frames in the workshop yard', 'bed'],
    ['24', 'Finished wooden bed frames lined up outside the workshop', 'bed'],
    ['25', 'Boy sitting on a newly built wooden bed frame in the workshop yard', 'bed']
].map(([n, caption, category]) => ({ url: `/ka-elton/ka-elton-${n}.jpg`, caption, category }))

// Photos tagged with no category are shown under this label.
export const WORKSHOP_LABEL = 'In the workshop'
