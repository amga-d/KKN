import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Route folders are case-sensitive on Vercel, and people type addresses in
  // lowercase. A rewrite (not a redirect) serves the same page at
  // /kampunginggris; Next matches rules case-insensitively, and an identity
  // rewrite can never loop the way a redirect could.
  async rewrites() {
    return [{ source: "/kampunginggris", destination: "/kampungInggris" }];
  },
};

export default nextConfig;
