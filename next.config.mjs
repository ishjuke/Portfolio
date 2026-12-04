/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add image domains here if you load project screenshots from external URLs:
  // images: { remotePatterns: [{ protocol: "https", hostname: "..." }] },

  // Old project URLs that were renamed, so links shared earlier keep working.
  async redirects() {
    return [
      { source: "/projects/doorbell-wearable", destination: "/projects/signalwear", permanent: true },
    ];
  },
};

export default nextConfig;
