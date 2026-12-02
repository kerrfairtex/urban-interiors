import { Box } from "@chakra-ui/react";
import Category from "../components/cat/Category";
import Featured from "../components/featured/Featured";
import Hero from "../components/hero/Hero";
import RecentWork from "../components/home/RecentWork";

export default function Home({ recentWork = [] }) {
  return (
    <Box
      bgColor={'bg.subtle'}>
      <Hero />
      <Category />
      <RecentWork photos={recentWork} />
      <Featured />
    </Box>
  )
}

// How many of the newest gallery photos the home page shows.
const RECENT_WORK = 8

// Built ahead of time and refreshed at most every minute (and right after admin edits).
export const getStaticProps = async () => {
  const { loadContent } = await import('../lib/settings')
  let recentWork = []
  try {
    const { db } = await import('../lib/db')
    const sql = await db()
    recentWork = await sql`SELECT id, url, caption FROM gallery_photos
      ORDER BY created_at DESC, position LIMIT ${RECENT_WORK}`
  } catch (e) {
    console.error('Recent work load failed:', e.message)
  }
  return { props: { content: await loadContent(), recentWork }, revalidate: 60 }
}
