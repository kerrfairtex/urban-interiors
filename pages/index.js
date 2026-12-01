import { Box } from "@chakra-ui/react";
import Category from "../components/cat/Category";
import Featured from "../components/featured/Featured";
import Hero from "../components/hero/Hero";

export default function Home() {
  return (
    <Box
      bgColor={'bg.subtle'}>
      <Hero />
      <Category />
      <Featured />
    </Box>
  )
}

// Built ahead of time and refreshed at most every minute (and right after admin edits).
export const getStaticProps = async () => {
  const { loadContent } = await import('../lib/settings')
  return { props: { content: await loadContent() }, revalidate: 60 }
}
