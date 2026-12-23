import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a small self-contained server, which keeps the Docker image small.
  output: "standalone",
};

export default nextConfig;
