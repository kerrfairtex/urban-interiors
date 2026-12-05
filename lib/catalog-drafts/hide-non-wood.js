// Products hidden from the shop because their design is not all wood: upholstery or cushions,
// leather, rattan/cane/wicker/rush/rope, metal frames or legs, glass panels, or veneer over an
// engineered core. Wooden pieces with only small hardware (pulls, hinges, bolts) stay visible.
// Hidden, not deleted: unhide any of them in admin.

export const HIDE_NON_WOOD_V1 = [
    'e2767374-6932-4f3e-9f4e-aaf14ca2f177', // sofa: Modular Three-Piece Performance Fabric Sofa
    'ad4d1d1f-4b4f-4ebb-b6f9-821c410da562', // sofa: Cherry Wood Three-Seat Lounge Sofa
    '2f101324-9ecb-4235-88bc-f230ee22b95e', // sofa: Solid Cherry Upholstered Sofa
    '13f68688-93ab-42ce-b131-a310d128c17d', // sofa: Wall-Hugger Reclining Loveseat
    '3c094e35-c0e3-4753-8412-51b810546602', // sofa: Amish Hardwood Sofa with Reversible Cushions
    '791d50b9-0b6b-42b4-83ab-c6e1eb6d8c9e', // sofa: Button-Tufted Chesterfield Sofa
    '58f3df2a-93a4-4e23-9fbe-ebeee52fc2c1', // sofa: Solid Wood Arm Two-Seat Sofa
    'c86f4719-6237-42fc-9149-6fc45f2c7498', // sofa: Modular Sectional Sofa with Chaise
    'dd8c26e4-b7da-4f43-a8e5-8a203eae542c', // sofa: Leather L-Sectional Sofa
    'e57aaf10-b96a-4526-a9f5-17bf7caa89e9', // sofa: Compact Tufted Loveseat
    '4313936e-8176-456c-8890-dc51b00cd2d7', // sofa: Slatted Hardwood Frame Sofa
    'ea630d0f-8f99-44c3-bff3-42cc685e4f3c', // sofa: Block-Arm Solid Wood Sofa
    'a7d6af26-bc58-417a-aed0-d07502284c95', // sofa: Raised-Panel Oak Sofa
    '9ac1475b-c026-4f27-b748-cd16f548102f', // sofa: Reclaimed Timber Sofa
    '04eb322a-5475-4cc8-9f44-ff998ccde1bc', // sofa: Wood-Frame Lounge Sofa
    'd43ff656-5648-4cf4-b44f-f425f3d11619', // sofa: Mid-Century Walnut Sofa
    '5114fa8e-0060-4584-b03e-f6c6b1b1ae76', // sofa: Rustic Acacia Slat-Back Sofa
    '160899f6-bbdb-48ae-960b-49fbdacb51b3', // sofa: Japandi Ash Low Sofa
    '432c004a-ca2a-44b4-93c9-02f7f9ae0452', // sofa: Classic Mahogany Rolled-Arm Sofa
    '24f4c74c-68f3-4097-ab08-d486cabadf95', // sofa: Minimalist Teak Modular Sofa
    'f594db9c-07e4-4c62-8d69-e332d63ab266', // sofa: Coastal Whitewashed Pine Sofa
    '01d0a2af-17eb-4577-a1e6-bb627c0ca5ae', // sofa: Art Deco Ebonized Oak Sofa
    '0178c9d7-65e2-40e0-98bf-7a89a269502a', // sofa: Traditional Narra Camelback Sofa
    'ab1e7604-2272-4060-8742-5d0efe8dd416', // sofa: Scandinavian Beech Two-Seat Sofa
    '51c0e8b0-b072-4c2b-885a-2087f6b6d446', // sofa: Modern Gmelina L-Shape Sofa
    '0bb3a313-7c88-4a4d-bf8b-8ea825e4e1be', // nightstand: Industrial Acacia Nightstand with Steel Legs
    'ff2b155a-e61a-4ad7-8b4c-24b1170aec14', // dresser: Japandi Ash Cane-Panel Dresser
    '0429eb64-7915-4436-bf73-04c86d4c217a', // dresser: Industrial Acacia Dresser with Iron Handles
    '66121fe9-8db5-47a9-aa90-8def1d8ada4a', // ward-robe: Industrial Acacia Wardrobe with Black Handles
    '0456ac44-b3f4-41df-82a0-106cbdf68444', // shoe-rack: Coastal Whitewashed Pine Shoe Bench
    '60309a94-9618-45a9-9025-d0c5b27d9319', // shoe-rack: Industrial Acacia Shoe Rack with Steel Frame
    '52e2e8e7-bcfb-4cee-aeb0-7bf74925c8ae', // shelf: Art Deco Ebonized Oak Display Cabinet
    '013e76e0-d38d-4477-a3d8-4509467401f5', // shelf: Industrial Acacia Bookshelf with Steel Brackets
    '775fde67-f004-468e-8ef8-2fd33b1ab407', // tv-console: Industrial Acacia TV Stand with Iron Frame
    'ada94fa9-520b-4504-b35b-9dcfc3bab328', // table-and-chair: Classic Wooden Dining Set (6-Seater)
    '1ff46d1d-747a-4add-a041-3b89292411f9', // table-and-chair: Modern Wooden 4-Seater Dining Set
    'fcfdf1a8-12ab-4e2b-9e27-efae8e0c9044', // table-and-chair: Live-Edge Wooden Dining Table
    '19ae6980-1dea-4440-8b62-e15b9f8b405a', // table-and-chair: Round Wooden Dining Set with White Chairs
    'a6e58ce3-ad19-4ee2-9c71-b74387cf5055', // table-and-chair: Round Dining Table with Upholstered Chairs
    'd9b8543c-0586-4852-bf2b-796a68f4a941', // table-and-chair: Industrial Steel-and-Wood Dining Set
    '78847281-c24c-4985-a2ca-821581150083', // table-and-chair: Shaker Cherry Dining Table with Ladder-Back Chairs
    '8ef8cfb8-d188-41b4-88a4-360a6c660ae7', // table-and-chair: Japandi Oak Low Table Set
    '06923e6a-5277-407d-b64c-5a94f7df3029', // table-and-chair: Classic Mahogany Writing Desk with Upholstered Chair
    'e296a71b-ace8-4273-9e49-c04fe6160614', // table-and-chair: Mid-Century Teak Sit-Stand Desk with Stool
    '39566eff-821d-4309-813e-52182c458826', // table-and-chair: Industrial Bistro Pub Table with Two Stools
    '1bb2a5f4-8a5c-48a0-87f5-4a7dcd00d3af', // table-and-chair: Bohemian Rattan and Teak Outdoor Dining Set
    'c3575c70-6497-4618-aa43-a9c218d46dc1', // table-and-chair: Art Deco Mahogany Card Table Set
    '62afcf32-7d0e-45c5-a3f7-15a336a68053', // table-and-chair: Rustic Oak Ladder-Back Chair Pair
    '25249965-0787-4f73-ac2e-ea664136a076', // table-and-chair: Mid-Century Walnut Lounge Dining Chair
    'd9361ced-42ed-459d-b0e6-4b767a782bad', // dining-room-sets: Round Pedestal Expansion Dining Set
    '5e6c4c99-2a58-4a08-be7b-a42f5083daea', // dining-room-sets: Butterfly-Leaf Leg Table Dining Set
    'bc10cd25-3757-41e6-a798-a63a7b28e4de', // dining-room-sets: French Country Cherry Dining Set
    '10567615-713e-4f25-bdce-49512db1a8e0', // dining-room-sets: Modern Round Dining Set with Upholstered Chairs
    'd591f654-30a8-444c-9a82-55d3442a66be', // dining-room-sets: Industrial Plank Table with Bench
    'ef201f98-62d2-4b00-910f-8d2bb289a507', // dining-room-sets: Traditional Oval Dining Set with China Hutch
    '764cd347-2c6b-40f2-bd9a-0f660c72c1fb', // dining-room-sets: Two-Tone Dining Set with Cane-Back Chairs
    'bc00e557-1363-446d-9dcb-d90e2dffa0cf', // dining-room-sets: Rustic Trestle Table with Wicker Chairs
    '526a01eb-9302-4c83-bf23-c39673d851a7', // dining-room-sets: Drop-Leaf Table with Ladder-Back Chairs
    '0d8d7e35-e8c8-4df1-b5f7-ae41d5e42c5c', // dining-room-sets: Classic Mahogany Eight-Seater Dining Set
    '802550dc-bcd1-48c9-bb8c-1c76b5e03fd4', // buffet-and-sideboard: Industrial Acacia Sideboard with Steel Legs
    '82892af6-531e-4b0a-b7f6-9bfabcd073e0', // coffee-table: Sora Acacia Live-Edge Coffee Table
    '9a749047-e04c-4c63-9403-565d0ee89173', // coffee-table: Industrial Acacia Coffee Table with Shelf
    '49eb90dd-a89b-4960-a6cf-c88b885faf17', // desk: Industrial Acacia Computer Desk with Steel Frame
    '0938a0f0-da4c-4346-b0ea-f7790dacdbc9', // bench: Mid-Century Walnut Bench with Tapered Legs
    'cd67c12c-601c-452f-a181-3314e8693411', // bench: Industrial Acacia Bench with Steel Frame
    'e3e0503e-7be0-454f-a192-7b02fdc72502', // bench: Coastal Whitewashed Pine Rope Bench
    'fd76b71f-1061-47a7-beb0-d19e66721b57', // doors: Modern Flush Wooden Door
    '61930ca6-c2c5-422e-9478-11ded4940263', // doors: Glazed Double Wooden Door
    'b1155257-7bf0-4159-8bcb-20f0871b2100', // doors: Acacia Barn Door
]
