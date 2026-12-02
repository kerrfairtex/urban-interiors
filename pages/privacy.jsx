import LegalPage, { A, ContactBlock, List, P } from '../components/legal/LegalPage'

export const PRIVACY_UPDATED = 'December 2, 2026'

const sections = [
    {
        title: 'Who is responsible for your data',
        body: <P>
            Ka Elton Furniture of Ronda, Cebu, Philippines (“we”, “us”) decides how the personal information collected on
            this website is used. We follow the Data Privacy Act of 2012 (Republic Act No. 10173). For any privacy question
            or request, contact us using the details at the end of this page.
        </P>
    },
    {
        title: 'What we collect',
        body: <List items={[
            <><b>Your account:</b> your name, email address and password. We store only a scrambled (hashed) version of your password, so nobody, including us, can read it.</>,
            <><b>Your orders:</b> the name, phone number and delivery address you enter at checkout, the items, options and prices, and the order’s status history.</>,
            <><b>Messages and quote requests:</b> what you send through the Contact page, product inquiries and bulk-order requests: your name, phone, email, company (if given) and message.</>,
            <><b>Cart and wishlist:</b> what you have saved, so it is still there next time you sign in.</>,
            <><b>Technical data:</b> our hosting provider keeps standard server logs (such as IP address, browser type and the pages requested) to run and protect the site.</>
        ]} />
    },
    {
        title: 'How we use it',
        body: <List items={[
            'To make, confirm, deliver and support your orders, including calling or messaging you about them.',
            'To answer your inquiries and quote requests.',
            'To keep your account working and secure, including password reset emails.',
            'To keep records we need for our business, taxes and any disputes.'
        ]} />
    },
    {
        title: 'Our legal basis',
        body: <P>
            We use your information because we need it to fulfil an order or request you made (a contract with you), to
            meet legal obligations such as keeping sales records, and for our legitimate interest in running and
            protecting the shop. We don’t send marketing emails, and if we ever want to, we will ask for your consent first.
        </P>
    },
    {
        title: 'Cookies and storage on your device',
        body: <List items={[
            <><b>One sign-in cookie</b> (<code>ui_session</code>) keeps you signed in for up to 30 days. It is needed for your account and cart to work.</>,
            <><b>Your browser’s local storage</b> keeps the list of product categories and the last product you opened, so pages load faster. Nothing personal is stored there.</>,
            'We do not use advertising or tracking cookies, and we don’t use analytics that follow you across other websites.'
        ]} />
    },
    {
        title: 'Who we share it with',
        body: <>
            <P>We never sell your information. We share it only with:</P>
            <List items={[
                'Our own staff, to handle your order or message.',
                'Delivery staff, who get your name, phone number and address to deliver your order.',
                <><b>Service providers</b> that run the site for us under their own data protection terms: Vercel (website hosting and photo storage), Neon (our database) and Resend (sending emails). Some of them process data on servers outside the Philippines.</>,
                <><b>Meta (Facebook Messenger)</b>, if you choose to message us there; Meta’s own privacy policy applies to those chats. The map on our Contact page is provided by Google Maps.</>,
                'Authorities, when the law requires it.'
            ]} />
        </>
    },
    {
        title: 'How long we keep it',
        body: <P>
            We keep your account until you ask us to delete it. We keep order records for as long as Philippine tax and
            business laws require (generally up to 10 years), even if your account is deleted. Inquiries we no longer need
            are deleted from time to time. Unused password reset links expire after 1 hour.
        </P>
    },
    {
        title: 'How we protect it',
        body: <P>
            The whole site uses encrypted connections (HTTPS). Passwords are hashed, sign-in cookies are signed and can’t be
            read by scripts on the page, and only our staff can open the admin area. No system is perfectly secure, so if
            we ever learn of a breach that puts you at risk, we will tell you and the National Privacy Commission as the
            law requires.
        </P>
    },
    {
        title: 'Your rights',
        body: <>
            <P>Under the Data Privacy Act you have the right to:</P>
            <List items={[
                'be told how your data is used (this page)',
                'get a copy of the personal data we hold about you',
                'have wrong or out-of-date data corrected',
                'have your data deleted or blocked, unless we must keep it by law',
                'object to how we use it, and withdraw consent you have given',
                'complain to the National Privacy Commission (privacy.gov.ph)'
            ]} />
            <P>
                To use any of these rights, contact us. We may ask you to confirm your identity first, and will reply within
                a reasonable time. You can change your name and delivery details yourself on each new order.
            </P>
        </>
    },
    {
        title: 'Children',
        body: <P>The site is meant for adults buying furniture. Please don’t create an account if you are under 18.</P>
    },
    {
        title: 'Changes and contact',
        body: <>
            <P>If we change this policy, we will update the date at the top of this page. For any privacy question or request:</P>
            <ContactBlock />
        </>
    }
]

const Privacy = () => (
    <LegalPage
        title={'Privacy Policy'}
        description={'How Ka Elton Furniture collects, uses and protects your personal information, and your rights under the Data Privacy Act.'}
        updated={PRIVACY_UPDATED}
        intro={<P>The short version: we collect only what we need to make and deliver your furniture and answer your messages. We don’t sell it, and we don’t use advertising trackers.</P>}
        sections={sections}
        other={<>See also our <A href={'/terms'}>Terms and Conditions</A>.</>}
    />
)

export const getStaticProps = async () => {
    const { loadContent } = await import('../lib/settings')
    return { props: { content: await loadContent() }, revalidate: 300 }
}

export default Privacy
