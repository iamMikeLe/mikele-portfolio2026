/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stop `next dev` from generating AGENTS.md in the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
