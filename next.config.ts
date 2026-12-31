import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links pointed at a generated PDF route; the CV is a static file now.
  async redirects() {
    return [
      { source: "/resume", destination: "/Kshitij_Jha_CV.pdf", permanent: false },
      // One address for search engines: www used to serve a second copy of every page.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.kshitijj.me" }],
        destination: "https://kshitijj.me/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
