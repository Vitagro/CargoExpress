/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Pour générer une version mobile avec Capacitor, décommentez la ligne suivante :
  // output: 'export',
  trailingSlash: true,
}

export default nextConfig
