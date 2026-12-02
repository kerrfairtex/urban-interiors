import LegalPage, { A, ContactBlock, List, P } from '../components/legal/LegalPage'

export const TERMS_UPDATED = 'December 2, 2026'

const sections = [
    {
        title: 'Who we are',
        body: <>
            <P>
                This website is run by Ka Elton Furniture, a furniture workshop in Ronda, Cebu, Philippines (“we”, “us”).
                These terms apply when you browse the site, create an account, send an inquiry or place an order.
                By using the site you agree to them. If you don’t agree, please don’t use the site.
            </P>
        </>
    },
    {
        title: 'Your account',
        body: <List items={[
            'Give your real name and an email address you can open. You need an account to order.',
            'Keep your password to yourself. You are responsible for orders placed from your account.',
            'If you think someone else has used your account, reset your password from the sign-in page and tell us.',
            'We may close an account that is used for fake orders, abuse or anything unlawful.'
        ]} />
    },
    {
        title: 'Products, photos and prices',
        body: <>
            <P>
                Our furniture is made by hand from natural wood, so every piece is slightly different. Grain, color and
                knots vary from piece to piece and may look a little different from the photos and from your screen.
                Measurements may differ by a small amount from the sizes listed.
            </P>
            <P>
                Prices are in Philippine pesos (₱). We try hard to keep prices and details correct. If we find a mistake
                in the price or description of something you ordered, we will tell you before we start making it, and you
                can confirm at the correct price or cancel.
            </P>
        </>
    },
    {
        title: 'Placing an order',
        body: <>
            <P>
                Placing an order on the site is a request to buy. It is not a binding sale until we contact you (by phone,
                Messenger or email) and confirm the order with you, including the final price, how you will pay and when
                it will be delivered. We may decline an order, for example if we can’t deliver to your area or can’t make
                the piece as described. You can follow every order under <A href={'/orders'}>My Orders</A>.
            </P>
            <P>
                Custom work (special sizes, finishes or designs, and bulk or business orders) is agreed with you directly,
                and what we agree in writing (including on Messenger) applies to that order.
            </P>
        </>
    },
    {
        title: 'Payment',
        body: <P>
            The site does not take payments online, and we will never ask for your card number on the site. We agree the
            payment method and timing with you when we confirm your order. For made-to-order furniture we may ask for a
            down payment before we start. If so, we tell you the amount when we confirm the order.
        </P>
    },
    {
        title: 'Delivery',
        body: <List items={[
            'The delivery fee is shown in your cart and at checkout before you order, and is added to your order total.',
            'Delivery dates are estimates. Handmade pieces take time, and weather or road conditions can cause delays. We will keep you updated.',
            'Please make sure someone is home to receive the order and that the furniture can fit through doors and stairways. Tell us in advance about anything that could make delivery difficult.',
            'Check your furniture when it arrives and tell us about any damage right away, ideally before the delivery team leaves.'
        ]} />
    },
    {
        title: 'Cancelling an order',
        body: <List items={[
            <>While your order says “Order placed” (Pending), you can cancel it yourself under <A href={'/orders'}>My Orders</A> at no cost.</>,
            'Once we have started making it (“Being made”), please contact us. Because each piece is cut and built for your order, we may keep part of any down payment to cover materials and work already done. We will tell you the amount before anything is final.',
            'We may cancel an order we can’t fulfil. If you have already paid, we refund what you paid for the part we can’t deliver.'
        ]} />
    },
    {
        title: 'Defects, returns and repairs',
        body: <>
            <P>
                If your furniture arrives damaged, or has a defect in the materials or workmanship, contact us with photos
                and your order number. We will repair it, replace it or refund you, as appropriate. These terms do not take
                away any rights you have under Philippine consumer law, including the Consumer Act of the Philippines
                (Republic Act No. 7394).
            </P>
            <P>
                We can’t accept returns because of a change of mind for made-to-order or custom pieces, or for damage caused
                after delivery, such as misuse, moisture, direct sun or moving the furniture yourself.
            </P>
        </>
    },
    {
        title: 'Using this website',
        body: <List items={[
            'Don’t place fake orders, send spam, or try to get into parts of the site or accounts that aren’t yours.',
            'The photos, text and designs on this site belong to Ka Elton Furniture. Don’t copy them for commercial use without asking us.',
            'We try to keep the site available and correct, but we can’t promise it will always be error-free or online.'
        ]} />
    },
    {
        title: 'Our responsibility',
        body: <P>
            To the extent the law allows, we are not responsible for indirect losses (such as lost income) arising from use
            of the site or from a delayed order. Where we are responsible, our liability is limited to the price you paid
            for the order concerned. Nothing in these terms limits liability that can’t be limited under Philippine law.
        </P>
    },
    {
        title: 'Privacy',
        body: <P>How we collect and use your personal information is explained in our <A href={'/privacy'}>Privacy Policy</A>.</P>
    },
    {
        title: 'Changes to these terms',
        body: <P>
            We may update these terms from time to time. The date at the top shows when they last changed. Orders are
            covered by the terms in force when you placed them.
        </P>
    },
    {
        title: 'Law and contact',
        body: <>
            <P>
                These terms are governed by the laws of the Philippines. If something goes wrong, please talk to us first.
                We will do our best to sort it out.
            </P>
            <ContactBlock />
        </>
    }
]

const Terms = () => (
    <LegalPage
        title={'Terms and Conditions'}
        description={'The terms for ordering handmade furniture from Ka Elton Furniture: orders, payment, delivery, cancellations and repairs.'}
        updated={TERMS_UPDATED}
        intro={<P>The short version: you order on the site, we call or message you to confirm the price, payment and delivery date, and then we make your furniture. You can cancel for free until we start making it.</P>}
        sections={sections}
        other={<>See also our <A href={'/privacy'}>Privacy Policy</A>.</>}
    />
)

export const getStaticProps = async () => {
    const { loadContent } = await import('../lib/settings')
    return { props: { content: await loadContent() }, revalidate: 300 }
}

export default Terms
