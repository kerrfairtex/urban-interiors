import { db } from '../../../lib/db'
import { withUser } from '../../../lib/auth'

// Numbers for the admin dashboard. Days and months are counted in Philippine time.
const TZ = 'Asia/Manila'
const DAYS = 30

export default withUser(async (req, res) => {
    if (req.method !== 'GET') return res.status(405).end()
    const sql = await db()

    const [orderStatus, month, daily, inquiryStatus, products, topAsked, topOrdered, activity, bulkStatus] = await Promise.all([
        sql`SELECT status, count(*)::int AS count FROM orders GROUP BY status`,
        // Sales exclude cancelled orders and the delivery fee is included, as charged.
        sql`SELECT count(*)::int AS orders, COALESCE(sum(total_price), 0)::float AS sales
            FROM orders
            WHERE status <> 'Cancelled'
              AND created_at >= date_trunc('month', now() AT TIME ZONE ${TZ}) AT TIME ZONE ${TZ}`,
        sql`WITH days AS (
                SELECT generate_series(
                    (now() AT TIME ZONE ${TZ})::date - ${DAYS - 1}::int,
                    (now() AT TIME ZONE ${TZ})::date, '1 day')::date AS day
            )
            SELECT to_char(d.day, 'YYYY-MM-DD') AS day,
                (SELECT count(*)::int FROM orders o WHERE (o.created_at AT TIME ZONE ${TZ})::date = d.day) AS orders,
                (SELECT count(*)::int FROM inquiries i WHERE (i.created_at AT TIME ZONE ${TZ})::date = d.day) AS inquiries
            FROM days d ORDER BY d.day`,
        sql`SELECT status, count(*)::int AS count FROM inquiries GROUP BY status`,
        sql`SELECT count(*)::int AS total, count(*) FILTER (WHERE hidden)::int AS hidden FROM products`,
        sql`SELECT i.product_name AS name, i.product_id AS pid, p.category, count(*)::int AS count
            FROM inquiries i LEFT JOIN products p ON p.id = i.product_id
            WHERE i.created_at > now() - interval '90 days'
            GROUP BY 1, 2, 3 ORDER BY count DESC, name LIMIT 5`,
        sql`SELECT item->>'title' AS name, item->>'pid' AS pid, item->>'category' AS category,
                   sum(COALESCE((item->>'quantity')::int, 1))::int AS count
            FROM orders o, jsonb_array_elements(o.items) item
            WHERE o.status <> 'Cancelled' AND o.created_at > now() - interval '90 days'
            GROUP BY 1, 2, 3 ORDER BY count DESC, name LIMIT 5`,
        // Latest happenings: orders placed, order status changes and inquiries.
        sql`(SELECT 'order' AS kind, o.created_at AS at, o.ref, o.fullname AS who, NULL AS status,
                    o.total_price::float AS amount, NULL AS product
             FROM orders o ORDER BY o.created_at DESC LIMIT 10)
            UNION ALL
            (SELECT 'status', e.created_at, o.ref, o.fullname, e.status, NULL, NULL
             FROM order_events e JOIN orders o ON o.id = e.order_id
             WHERE e.created_at > o.created_at + interval '1 second'
             ORDER BY e.created_at DESC LIMIT 10)
            UNION ALL
            (SELECT 'inquiry', i.created_at, NULL, i.name, i.status, i.quoted_price::float, i.product_name
             FROM inquiries i ORDER BY i.created_at DESC LIMIT 10)
            ORDER BY at DESC LIMIT 12`,
        sql`SELECT status, count(*)::int AS count FROM bulk_requests GROUP BY status`
    ])

    const counts = (rows) => Object.fromEntries(rows.map(r => [r.status, r.count]))
    return res.status(200).json({
        orders: { byStatus: counts(orderStatus), thisMonth: month[0] },
        inquiries: { byStatus: counts(inquiryStatus) },
        bulk: { byStatus: counts(bulkStatus) },
        products: products[0],
        daily,
        topAsked,
        topOrdered,
        activity
    })
}, { admin: true })
