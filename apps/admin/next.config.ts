import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@workspace/ui"],
  allowedDevOrigins: ['10.10.101.250', "http://10.10.101.250"]
}

export default nextConfig
