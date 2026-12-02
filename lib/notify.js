// Server-only: email the shop owner about new inquiries, new orders and cancelled orders.
// Uses Resend (https://resend.com) over plain fetch. Needs two env vars:
//   RESEND_API_KEY        - API key from resend.com
//   INQUIRY_NOTIFY_EMAIL  - where alerts go (comma-separated for several)
// Optional: INQUIRY_FROM_EMAIL - sender; defaults to Resend's test sender, which
// can only deliver to the email address the Resend account was created with.
// If the vars are missing, nothing is sent and inquiries still save normally.
// Without a product (a message from the Contact page) only the customer part is sent.
import { describeSelection, getDimensions, peso } from '../utils/productOptions'

const escape = (s) => String(s ?? '').replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
))

export const notifyInquiry = async ({ product, subject, selection, price, name, phone, email, message, siteUrl }) => {
    const key = process.env.RESEND_API_KEY
    const to = (process.env.INQUIRY_NOTIFY_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean)
    if (!key || !to.length) return

    if (!product) return sendGeneral({ key, to, subject, name, phone, email, message, siteUrl })
    const options = describeSelection(selection)
    const productUrl = siteUrl ? `${siteUrl}/${product.category}/${product.pid}` : ''
    const absolute = (src) => (!src ? '' : /^https?:\/\//.test(src) ? src : siteUrl ? `${siteUrl}${src}` : '')
    const image = absolute((product.images || [])[0])
    const dims = getDimensions(product, selection)
    const dimText = dims.width ? `${dims.width} × ${dims.depth} × ${dims.height} cm (W × D × H)` : ''
    const wood = product.details?.wood || {}
    const colors = (product.color || []).join(', ')

    const rows = [
        ['Product', product.productName],
        ['Options', options],
        ['Quoted price', peso(price)],
        ['Size', dimText],
        ['Weight', dims.weight ? `${dims.weight} kg` : ''],
        ['Wood', wood.species || ''],
        ['Colors', colors]
    ].filter(([, v]) => v)
    const customer = [
        ['Name', name],
        ['Phone', phone || '-'],
        ['Email', email || '-']
    ]
    const table = (list) => `<table cellpadding="6" style="border-collapse:collapse;font-size:14px">
            ${list.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top;white-space:nowrap">${k}</td><td><b>${escape(v)}</b></td></tr>`).join('')}
        </table>`

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#222">
        <h2 style="margin:0 0 4px">New inquiry from ${escape(name)}</h2>
        <p style="margin:0 0 16px;color:#666">${escape(product.productName)}</p>

        <h3 style="margin:16px 0 6px">Customer</h3>
        ${table(customer)}
        ${message ? `<p style="white-space:pre-wrap;border-left:3px solid #ccc;padding-left:10px">${escape(message)}</p>` : ''}
        ${phone ? `<p><a href="tel:${escape(phone)}">Call ${escape(phone)}</a></p>` : ''}

        <h3 style="margin:20px 0 6px">Product</h3>
        ${image ? `<a href="${escape(productUrl)}"><img src="${escape(image)}" alt="${escape(product.productName)}" width="560" style="max-width:100%;height:auto;border-radius:8px;display:block"></a>` : ''}
        ${table(rows)}
        ${product.desc ? `<p style="font-size:14px;line-height:1.5">${escape(product.desc)}</p>` : ''}
        ${wood.construction?.length ? `<ul style="font-size:14px;padding-left:18px">${wood.construction.map(c => `<li>${escape(c)}</li>`).join('')}</ul>` : ''}
        ${productUrl ? `<p><a href="${escape(productUrl)}">View product on the website</a> · <a href="${escape(siteUrl)}/admin">Open admin inquiries</a></p>` : ''}
        </div>`
    const text = [
        `New inquiry from ${name}`,
        ...customer.map(([k, v]) => `${k}: ${v}`),
        message ? `\n${message}` : '',
        '',
        ...rows.map(([k, v]) => `${k}: ${v}`),
        product.desc ? `\n${product.desc}` : '',
        productUrl ? `\n${productUrl}` : ''
    ].join('\n')

    await send({ key, to, subject: `New inquiry: ${product.productName} - ${name}`, html, text, email })
}

const send = async ({ key, to, subject, html, text, email }) => {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: process.env.INQUIRY_FROM_EMAIL || 'Ka Elton Website <onboarding@resend.dev>',
            to,
            subject,
            html,
            text,
            ...(email ? { reply_to: email } : {})
        })
    })
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text().catch(() => '')}`)
}

const sendGeneral = ({ key, to, subject, name, phone, email, message, siteUrl }) => {
    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#222">
        <h2 style="margin:0 0 4px">New message from ${escape(name)}</h2>
        <p style="margin:0 0 16px;color:#666">${escape(subject)} · sent from the Contact page</p>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
            ${[['Name', name], ['Phone', phone || '-'], ['Email', email || '-']].map(([k, v]) => `<tr><td style="color:#666">${k}</td><td><b>${escape(v)}</b></td></tr>`).join('')}
        </table>
        <p style="white-space:pre-wrap;border-left:3px solid #ccc;padding-left:10px">${escape(message)}</p>
        ${phone ? `<p><a href="tel:${escape(phone)}">Call ${escape(phone)}</a></p>` : ''}
        ${siteUrl ? `<p><a href="${escape(siteUrl)}/admin">Open admin inquiries</a></p>` : ''}
        </div>`
    const text = [`New message from ${name} (${subject})`, `Phone: ${phone || '-'}`, `Email: ${email || '-'}`, '', message].join('\n')
    return send({ key, to, subject: `New message: ${subject} - ${name}`, html, text, email })
}

// Tells the owner a customer cancelled their order (same env vars as inquiries).
export const notifyOrderCancelled = async ({ order, reason, siteUrl }) => {
    const key = process.env.RESEND_API_KEY
    const to = (process.env.INQUIRY_NOTIFY_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean)
    if (!key || !to.length) return
    const items = (order.items || []).map(i => `${i.quantity} × ${i.title}${i.options ? ` (${describeSelection(i.options)})` : ''}`)
    const rows = [
        ['Order', order.ref],
        ['Customer', order.fullname],
        ['Phone', order.phone || '-'],
        ['Email', order.email || '-'],
        ['Total', peso(order.totalPrice)],
        ['Reason', reason]
    ]
    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#222">
        <h2 style="margin:0 0 4px">Order ${escape(order.ref)} was cancelled by the customer</h2>
        <p style="margin:0 0 16px;color:#666">They cancelled it from My Orders before it was started.</p>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
            ${rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td><b>${escape(v)}</b></td></tr>`).join('')}
        </table>
        <ul style="font-size:14px;padding-left:18px">${items.map(i => `<li>${escape(i)}</li>`).join('')}</ul>
        ${siteUrl ? `<p><a href="${escape(siteUrl)}/admin">Open admin orders</a></p>` : ''}
        </div>`
    const text = [`Order ${order.ref} was cancelled by the customer`, ...rows.map(([k, v]) => `${k}: ${v}`), '', ...items].join('\n')
    await send({ key, to, subject: `Order cancelled: ${order.ref} - ${order.fullname}`, html, text, email: order.email })
}

// Tells the owner a new order came in (same env vars as inquiries), with everything
// needed to call the customer and start on it.
export const notifyNewOrder = async ({ order, siteUrl }) => {
    const key = process.env.RESEND_API_KEY
    const to = (process.env.INQUIRY_NOTIFY_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean)
    if (!key || !to.length) return
    const absolute = (src) => (!src ? '' : /^https?:\/\//.test(src) ? src : siteUrl ? `${siteUrl}${src}` : '')
    const items = order.items || []
    const customer = [
        ['Order', order.ref],
        ['Name', order.fullname],
        ['Phone', order.phone || '-'],
        ['Email', order.email || '-'],
        ['Deliver to', [order.address, order.city, order.state].filter(Boolean).join(', ')],
        ['Total', `${peso(order.totalPrice)} (incl. delivery)`]
    ]
    const itemRows = items.map(i => {
        const img = absolute(i.img)
        const options = [i.options ? describeSelection(i.options) : '', i.color?.name ? `Color: ${i.color.name}` : ''].filter(Boolean).join(' · ')
        return `<tr>
            <td style="padding:6px;vertical-align:top">${img ? `<img src="${escape(img)}" alt="" width="64" height="64" style="object-fit:cover;border-radius:6px;display:block">` : ''}</td>
            <td style="padding:6px;vertical-align:top;font-size:14px"><b>${escape(i.title)}</b>
                ${options ? `<br><span style="color:#666">${escape(options)}</span>` : ''}
                <br>${i.quantity} × ${escape(peso(i.price))}</td>
        </tr>`
    }).join('')
    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#222">
        <h2 style="margin:0 0 4px">New order ${escape(order.ref)} from ${escape(order.fullname)}</h2>
        <p style="margin:0 0 16px;color:#666">${peso(order.totalPrice)} · ${items.reduce((n, i) => n + Number(i.quantity || 0), 0)} item(s). Call the customer to confirm.</p>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
            ${customer.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top;white-space:nowrap">${k}</td><td><b>${escape(v)}</b></td></tr>`).join('')}
        </table>
        ${order.phone ? `<p><a href="tel:${escape(order.phone)}">Call ${escape(order.phone)}</a></p>` : ''}
        <h3 style="margin:20px 0 6px">Items</h3>
        <table style="border-collapse:collapse">${itemRows}</table>
        ${siteUrl ? `<p><a href="${escape(siteUrl)}/admin">Open admin orders</a> to update the status.</p>` : ''}
        </div>`
    const text = [
        `New order ${order.ref} from ${order.fullname}`,
        ...customer.map(([k, v]) => `${k}: ${v}`),
        '',
        ...items.map(i => `${i.quantity} × ${i.title}${i.options ? ` (${describeSelection(i.options)})` : ''} - ${peso(i.price)}`),
        siteUrl ? `\n${siteUrl}/admin` : ''
    ].join('\n')
    await send({ key, to, subject: `New order ${order.ref}: ${peso(order.totalPrice)} - ${order.fullname}`, html, text, email: order.email })
}

// Tells the owner about a new bulk / business quote request.
export const notifyBulkRequest = async ({ request: r, siteUrl }) => {
    const key = process.env.RESEND_API_KEY
    const to = (process.env.INQUIRY_NOTIFY_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean)
    if (!key || !to.length) return
    const totalQty = r.items.reduce((n, i) => n + i.quantity, 0)
    const contact = [
        ['Request', r.ref],
        ['Name', r.name],
        ['Company', r.company || '-'],
        ['Business', r.businessType || '-'],
        ['Phone', r.phone || '-'],
        ['Email', r.email || '-'],
        ['Deliver to', r.city || '-'],
        ['Needed by', r.neededBy || '-'],
        ['Budget', r.budget || '-'],
        ['List price estimate', r.estimate ? `${peso(r.estimate)} (catalog items, before any bulk discount)` : '-']
    ]
    const itemLine = (i) => `${i.quantity} × ${i.name}${i.custom ? ' (custom)' : ''}${i.unitPrice ? ` - from ${peso(i.unitPrice)} each` : ''}${i.notes ? ` - ${i.notes}` : ''}`
    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#222">
        <h2 style="margin:0 0 4px">Bulk quote request from ${escape(r.company || r.name)}</h2>
        <p style="margin:0 0 16px;color:#666">${totalQty} piece(s), ${r.items.length} item(s). Reply with a quote.</p>
        <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
            ${contact.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top;white-space:nowrap">${k}</td><td><b>${escape(v)}</b></td></tr>`).join('')}
        </table>
        <h3 style="margin:20px 0 6px">Items</h3>
        <ul style="font-size:14px;padding-left:18px">${r.items.map(i => `<li>${escape(itemLine(i))}</li>`).join('')}</ul>
        ${r.notes ? `<p style="white-space:pre-wrap;border-left:3px solid #ccc;padding-left:10px">${escape(r.notes)}</p>` : ''}
        ${r.phone ? `<p><a href="tel:${escape(r.phone)}">Call ${escape(r.phone)}</a></p>` : ''}
        ${siteUrl ? `<p><a href="${escape(siteUrl)}/admin">Open admin bulk quotes</a></p>` : ''}
        </div>`
    const text = [`Bulk quote request ${r.ref}`, ...contact.map(([k, v]) => `${k}: ${v}`), '', ...r.items.map(itemLine), r.notes ? `\n${r.notes}` : ''].join('\n')
    await send({ key, to, subject: `Bulk quote request ${r.ref}: ${totalQty} pcs - ${r.company || r.name}`, html, text, email: r.email })
}

// Emails a customer their "set a new password" link.
// Note: on Resend's test sender (no INQUIRY_FROM_EMAIL), this only reaches the email the
// Resend account was made with; other addresses are refused until a domain is verified.
export const sendPasswordReset = async ({ to, fullname, link, minutes }) => {
    const key = process.env.RESEND_API_KEY
    if (!key) throw new Error('RESEND_API_KEY is not set')
    const html = `
        <div style="font-family:Arial,sans-serif;max-width:520px;color:#222">
        <h2 style="margin:0 0 12px">Set a new password</h2>
        <p>Hi ${escape(fullname || 'there')},</p>
        <p>Someone (hopefully you) asked to reset the password for your Ka Elton Furniture account.
        Click the button to choose a new one. The link works once and expires in ${minutes} minutes.</p>
        <p style="margin:24px 0"><a href="${escape(link)}" style="background:#b8860b;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold">Set a new password</a></p>
        <p style="font-size:13px;color:#666">Or copy this link: <br>${escape(link)}</p>
        <p style="font-size:13px;color:#666">If you didn’t ask for this, ignore this email. Your password stays the same.</p>
        </div>`
    const text = [
        `Hi ${fullname || 'there'},`, '',
        'Someone (hopefully you) asked to reset the password for your Ka Elton Furniture account.',
        `Open this link to choose a new one. It works once and expires in ${minutes} minutes:`, '',
        link, '',
        'If you didn’t ask for this, ignore this email. Your password stays the same.'
    ].join('\n')
    await send({ key, to: [to], subject: 'Reset your Ka Elton Furniture password', html, text })
}
