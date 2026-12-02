/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org"
      },
      {
        protocol: "https",
        hostname: "live.staticflickr.com"
      },
      {
        protocol: "https",
        hostname: "pd.w.org"
      }
    ]
  }
};

export default nextConfig;
