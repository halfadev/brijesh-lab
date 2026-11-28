import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig = (phase: string): NextConfig => ({
  devIndicators: false,
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? process.env.WEBSITE_DEV_DIST_DIR || ".next-dev" : ".next",
  async redirects() {
    return [
      { source: "/learn", destination: "/essays", permanent: true },
      { source: "/learn/four-wall-vs-network-visibility", destination: "/essays/four-wall-vs-network-visibility", permanent: true },
      { source: "/learn/one-medicine-five-systems", destination: "/essays/one-medicine-five-systems", permanent: true },
      { source: "/learn/global-life-sciences/a-file-can-arrive-without-the-data-arriving", destination: "/essays/a-file-can-arrive-without-the-data-arriving", permanent: true },
      { source: "/learn/global-life-sciences/01-industry-map", destination: "/essays/01-industry-map", permanent: true },

      {
        source: "/why-this-site-exists",
        destination: "/",
        permanent: true,
      },
      {
        source: "/writing/i-have-been-writing-for-years",
        destination: "/",
        permanent: true,
      },
      {
        source: "/videos/welcome-to-making-sense-of-complex-systems",
        destination: "/",
        permanent: true,
      },
      {
        source: "/start-here",
        destination: "/essays/01-industry-map",
        permanent: true,
      },
      {
        source: "/learn/global-life-sciences",
        destination: "/essays/01-industry-map",
        permanent: true,
      },
      {
        source: "/explainers",
        destination: "/essays",
        permanent: true,
      },
      {
        source: "/explainers/one-medicine-five-systems",
        destination: "/essays/one-medicine-five-systems",
        permanent: true,
      },
      {
        source: "/explainers/four-wall-vs-network-visibility",
        destination: "/essays/four-wall-vs-network-visibility",
        permanent: true,
      },
    ];
  },
});

export default nextConfig;
