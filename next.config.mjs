/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve the pre-optimised JPGs in assets/images directly instead of through
    // Vercel's Image Optimization. On the Hobby plan, optimisation has a monthly
    // allowance shared across every project on the account; once it runs out, new
    // images return a 402 error and only the alt text shows. Blur placeholders
    // still work because they are generated at build time.
    unoptimized: true,
  },
};

export default nextConfig;
