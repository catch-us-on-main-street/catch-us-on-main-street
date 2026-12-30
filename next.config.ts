import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Addresses that were live before January 2027. The guide is no longer posted (Jennifer sends it once
  // a call is booked), and The Itinerary is one line on the Services page.
  async redirects() {
    return [
      { source: "/how-we-work-together-guide.pdf", destination: "/services", permanent: false },
      { source: "/services/the-itinerary", destination: "/services#the-itinerary", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
