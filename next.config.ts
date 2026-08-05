import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // The dev server blocks cross-origin requests to /_next/* by default, which
  // kills HMR and hydration — and therefore every interaction — when the site
  // is opened over the LAN instead of localhost. List the hosts used for
  // on-device testing. Development only; has no effect on a production build.
  allowedDevOrigins: ["192.168.1.22", "192.168.1.*", "*.local"],
};

export default nextConfig;
