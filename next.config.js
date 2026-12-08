/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // With Back/Forward, return to where the visitor was on the page instead of the top.
  experimental: { scrollRestoration: true },
  images: {
    // Serve the original files instead of Vercel's image optimizer. The Hobby plan's
    // optimizer quota ran out on 2026-12-07 and it then answers 402 for any photo it
    // hasn't cached, which left empty boxes in the shop. The originals are already small.
    unoptimized: true,
    // New photos live in Supabase Storage; older ones stay on Vercel Blob.
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' },
      { protocol: 'https', hostname: '**.public.blob.vercel-storage.com' }
    ]
  }
}

module.exports = nextConfig
