import { Box } from "@chakra-ui/react";
import Category from "../components/cat/Category";
import Featured from "../components/featured/Featured";
import Hero from "../components/hero/Hero";
import RecentWork from "../components/home/RecentWork";

export default function Home({ recentWork = [], heroPhotos = [] }) {
  return (
    <Box
      bgColor={'bg.canvas'}>
      <Hero photos={heroPhotos} />
      <Category />
      <RecentWork photos={recentWork} />
      <Featured />
    </Box>
  )
}

// How many of the newest gallery photos the home page shows.
const RECENT_WORK = 8
// Most photos the banner rotates through (they all load with the page).
const HERO_MAX = 30

// Built ahead of time and refreshed at most every minute (and right after admin edits).
export const getStaticProps = async () => {
  const { loadContent } = await import('../lib/settings')
  let recentWork = []
  let heroPhotos = []
  try {
    const { db } = await import('../lib/db')
    const sql = await db()
    ;[recentWork, heroPhotos] = await Promise.all([
      sql`SELECT id, url, caption FROM gallery_photos ORDER BY created_at DESC, position LIMIT ${RECENT_WORK}`,
      // Banner: photos switched on in admin -> Gallery, in gallery order.
      sql`SELECT url, caption FROM gallery_photos WHERE in_hero ORDER BY position, created_at LIMIT ${HERO_MAX}`
    ])
  } catch (e) {
    console.error('Home photos load failed:', e.message)
  }
  return { props: { content: await loadContent(), recentWork, heroPhotos }, revalidate: 60 }
}
