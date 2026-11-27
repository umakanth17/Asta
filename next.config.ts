import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
  },
  outputFileTracingIncludes: {
    "/api/downloads/[token]": ["./storage/products/**/*"],
  },
};

export default nextConfig;
