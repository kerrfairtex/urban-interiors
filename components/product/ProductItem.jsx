import { Box, Flex, IconButton, Text, Tooltip } from '@chakra-ui/react'
import Image from 'next/image'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import { Heart, Trash } from 'phosphor-react'
import { connect, useSelector } from 'react-redux'
import ShareProduct from './ShareProduct'
import { authHref } from '../../utils/authReturn'
import { addToWishlist, deleteFromWishlist } from '../../store/wishlistReducer'

const ProductItem = ({ productId, productTitle, productImg, productPrice, productCategory, addToWishlist, deleteFromWishlist }) => {
    const router = useRouter()
    const catPath = productCategory || router.query.products

    const wishlist = useSelector((state) => state.session.profile.wishlist)
    const hasNotAuth = useSelector((state) => state.session.profile.isEmpty)

    return (
        <Flex
            flexDirection={'column'}
            position={'relative'}
            role={'group'}
            cursor={'pointer'}
            onClick={(e) => {
                localStorage.setItem('PRODUCT_REF', productId)
                router.push(`/${catPath}/${productId}`)
            }}>

            <ShareProduct
                variant={'icon'}
                title={productTitle}
                url={`/${catPath}/${productId}`}
                image={productImg}
                price={productPrice}
            />

            <Box
                width={'full'}
                rounded={'sm'}
                overflow={'hidden'}
                bg={'bg.muted'}
                position={'relative'}
                sx={{ aspectRatio: '1 / 1' }}>
                <Image
                    src={productImg}
                    fill
                    sizes={'(min-width: 62em) 22vw, (min-width: 48em) 30vw, 48vw'}
                    style={{ objectFit: 'cover' }}
                    alt={productTitle} />
            </Box>

            {
                wishlist?.includes(productId) ?
                    <Tooltip hasArrow label={'Delete from wishlist'} placement={'left'} textColor={'white'} bgColor={'bg.inverse'}>
                        <IconButton
                            aria-label={'Remove from wishlist'}
                            variant={'ghost'}
                            position={'absolute'}
                            shadow={'sm'}
                            top={2}
                            right={2}
                            bgColor={'bg.surface'}
                            rounded={'full'}
                            icon={
                                <Trash size={22} />
                            }
                            onClick={(e) => {
                                e.stopPropagation()
                                deleteFromWishlist(productId, wishlist)
                            }}
                            _hover={{
                                bgColor: 'accent.solid',
                                color: 'white'
                            }}
                        />
                    </Tooltip>
                    :
                    <Tooltip hasArrow label={'Add to wishlist'} placement={'left'} textColor={'white'} bgColor={'bg.inverse'}>
                        <IconButton
                            aria-label={'Add to wishlist'}
                            variant={'ghost'}
                            position={'absolute'}
                            shadow={'sm'}
                            top={2}
                            right={2}
                            bgColor={'bg.surface'}
                            rounded={'full'}
                            icon={
                                <Heart size={22} />
                            }
                            onClick={(e) => {
                                e.stopPropagation()
                                if (hasNotAuth)
                                    router.push(authHref('signup', { next: router.asPath, reason: 'wishlist' }))
                                else addToWishlist(productId, wishlist)
                            }}
                            _hover={{
                                bgColor: 'accent.solid',
                                color: 'white'
                            }}
                        />
                    </Tooltip>
            }

            {/* The name is a real link, so the card can be reached with the keyboard. */}
            <Text
                as={NextLink}
                href={`/${catPath}/${productId}`}
                onClick={(e) => {
                    e.stopPropagation()
                    localStorage.setItem('PRODUCT_REF', productId)
                }}
                fontSize={{ base: 'sm', md: 'md' }}
                color={'text.primary'}
                lineHeight={1.35}
                marginTop={3}
                noOfLines={2}
                title={productTitle}
                _groupHover={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                {productTitle}
            </Text>

            <Text
                fontWeight={'bold'}
                fontSize={{ base: 'sm', md: 'md' }}
                color={'text.primary'}
                marginTop={1}>
                {productPrice}
            </Text>
        </Flex>
    )
}

export const matchDispatchToProps = dispatch => {
    return {
        addToWishlist: (productId, prevWishlist) =>
            dispatch(addToWishlist(productId, prevWishlist)),
        deleteFromWishlist: (productId, prevWishlist) =>
            dispatch(deleteFromWishlist(productId, prevWishlist))
    }
}

export default connect(null, matchDispatchToProps)(ProductItem)
