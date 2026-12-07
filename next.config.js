/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // New photos live in Supabase Storage; older ones stay on Vercel Blob.
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co', pathname: '/storage/v1/object/public/**' },
      { protocol: 'https', hostname: '**.public.blob.vercel-storage.com' }
    ]
  }
}

module.exports = nextConfig
