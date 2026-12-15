import Head from 'next/head'

const Meta = ({ title, keywords, description }) => {
    return (
        <Head>
            {/* viewport-fit=cover: the installed app can use the whole screen; padding keeps clear of notches. */}
            <meta name='viewport' content='width=device-width, initial-scale=1, viewport-fit=cover' />
            <meta name='keywords' content={keywords} />
            <meta name='description' content={description} />
            <meta charSet='utf-8' />
            <title>{title}</title>
        </Head>
    )
}

Meta.defaultProps = {
    title: 'Ka Elton Furniture',
    keywords: 'furniture, dining, office chair, bedroom furniture, \
         sofa, couch, pallet, bed, wardrobe, shoe-rack, chair, table, tv stand, tv console',
    description: 'Handcrafted solid wood furniture made to order in our workshop in Ronda, Cebu: beds, sofas, dining sets, cabinets, shelves and doors.'
}

export default Meta
