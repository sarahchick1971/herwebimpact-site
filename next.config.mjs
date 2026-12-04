/** @type {import('next').NextConfig} */
const nextConfig = {
  // Addresses from the old website, sent to the matching new page so
  // existing Google results and shared links keep working.
  async redirects() {
    return [
      { source: '/gallery', destination: '/our-impact', permanent: true },
    ];
  },
};

export default nextConfig;
