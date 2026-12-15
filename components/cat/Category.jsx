import { Box, Flex, Grid, Image as ChakraImage, Text } from '@chakra-ui/react'

import couch from '../../public/couch.png'
import console from '../../public/console.png'
import shelf from '../../public/shelf.png'
import shoeRack from '../../public/shoe_rack.png'
import wardrobe from '../../public/wardrobe.png'
import bed from '../../public/bed.png'
import chair from '../../public/chair.png'
import door from '../../public/door.png'
import nightstand from '../../public/nightstand.png'
import dresser from '../../public/dresser.png'
import desk from '../../public/desk.png'
import sideboard from '../../public/sideboard.png'
import coffeeTable from '../../public/coffee_table.png'
import bench from '../../public/bench.png'
import diningSet from '../../public/dining_set.png'
import Link from 'next/link'
import { useCategories } from '../../utils/categories'
import Image from 'next/image'

const icons = {
    'sofa': couch, 'bed': bed, 'nightstand': nightstand, 'dresser': dresser,
    'ward-robe': wardrobe, 'shoe-rack': shoeRack, 'shelf': shelf, 'tv-console': console,
    'table-and-chair': chair, 'dining-room-sets': diningSet, 'buffet-and-sideboard': sideboard, 'coffee-table': coffeeTable,
    'desk': desk, 'bench': bench, 'doors': door
}

// One category: its cover photo (set in admin) or, without one, the line-drawn icon on a
// shaving-coloured board. Name underneath in the slab.
const CategoryItem = ({ catImg, cover, catTitle, slug }) => (
    <Box as={'li'} listStyleType={'none'}>
        <Box
            as={Link}
            href={`/${slug}`}
            display={'block'}
            role={'group'}
            rounded={'sm'}
            _focusVisible={{ outline: '2px solid', outlineColor: 'accent.solid', outlineOffset: '3px' }}>
            <Flex
                position={'relative'}
                overflow={'hidden'}
                rounded={'sm'}
                bg={'bg.muted'}
                alignItems={'center'}
                justifyContent={'center'}
                sx={{ aspectRatio: '4 / 3' }}>
                {cover
                    // Below the banner, so it loads only when scrolled near (some old covers are 1 MB+).
                    ? <ChakraImage src={cover} alt={''} loading={'lazy'} decoding={'async'}
                        position={'absolute'} inset={0} boxSize={'full'} objectFit={'cover'}
                        transition={'transform .5s ease'} _groupHover={{ transform: 'scale(1.04)' }}
                        sx={{ '@media (prefers-reduced-motion: reduce)': { transition: 'none' } }} />
                    : catImg && <Image src={catImg} alt={''} width={72} className={'line-icon'} />}
            </Flex>
            <Text
                marginTop={2}
                fontFamily={'heading'}
                fontWeight={600}
                fontSize={{ base: 'md', md: 'lg' }}
                lineHeight={1.2}
                color={'text.primary'}
                _groupHover={{ color: 'accent.text', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                {catTitle}
            </Text>
        </Box>
    </Box>
)

const Category = () => {
    const CATEGORIES = useCategories()
    return (
        <Box
            id={'products'}
            as={'section'}
            aria-labelledby={'categories-title'}
            paddingX={{ base: 5, md: 8, lg: 12 }}
            paddingY={{ base: 10, lg: 16 }}
            sx={{ scrollMarginTop: '80px' }}>

            <Text id={'categories-title'} as={'h2'} fontSize={{ base: '2xl', lg: '4xl' }} color={'text.primary'}>
                Shop by category
            </Text>
            <Text fontSize={{ base: 'sm', md: 'md' }} color={'text.body'} marginTop={1}>
                Beds, tables, cabinets, doors and more, all in solid wood
            </Text>

            <Grid
                as={'ul'}
                marginTop={{ base: 6, lg: 8 }}
                columnGap={{ base: 3, md: 5 }}
                rowGap={{ base: 5, md: 7 }}
                gridTemplateColumns={{
                    base: 'repeat(2, minmax(0, 1fr))',
                    md: 'repeat(3, minmax(0, 1fr))',
                    lg: 'repeat(5, minmax(0, 1fr))'
                }}>
                {CATEGORIES.map(c => (
                    <CategoryItem key={c.slug} catImg={icons[c.slug]} cover={c.image} catTitle={c.title} slug={c.slug} />
                ))}
            </Grid>
        </Box>
    )
}

export default Category
