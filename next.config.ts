import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The assistant reads the knowledge base from disk, so ship it with the function
  outputFileTracingIncludes: {
    '/api/ask': ['./knowledge-base.md'],
  },
}

export default nextConfig
