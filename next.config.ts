import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // for edit size of formData defualt will be 1mb
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    }
  }
};

export default nextConfig;
