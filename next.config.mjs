/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: { ignoreBuildErrors: false },
  async rewrites() {
    return [{ source: "/nota-:category", destination: "/nota/:category" }];
  }
};
export default nextConfig;
