import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  serverExternalPackages: ['@turbodocx/html-to-docx'],
  // Evita que `next dev` genere AGENTS.md en la raíz del repo
  agentRules: false,
}

export default nextConfig
