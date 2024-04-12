/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "eatwithmikele-bucket.s3.eu-central-1.amazonaws.com",
      "picsum.photos",
    ],
  },
};

export default nextConfig;
