// The shop's contact details, in one place for the footer, About, Contact and Google data.
// WHATSAPP: the number in international form (e.g. 639171234567); the WhatsApp button
// only shows when it is set.
export const BUSINESS = {
    name: 'Ka Elton Furniture',
    phone: '09637130812',
    phoneDisplay: '0963 713 0812',
    phoneIntl: '+639637130812',
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '',
    messengerPage: process.env.NEXT_PUBLIC_MESSENGER_PAGE || 'kerrkerr711',
    address: {
        line: 'Brgy. Santa Cruz, Ronda, Cebu',
        locality: 'Ronda',
        region: 'Cebu',
        country: 'PH'
    },
    mapQuery: 'Santa Cruz, Ronda, Cebu, Philippines'
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapQuery)}`
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&z=14&output=embed`
export const messengerLink = `https://m.me/${BUSINESS.messengerPage}`
export const whatsappLink = BUSINESS.whatsapp ? `https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, '')}` : ''
