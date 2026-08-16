import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 82],
  },
  // Next's file tracer doesn't reliably detect Prisma's dynamically
  // loaded native query-engine binary as a dependency, so it gets
  // dropped from the serverless function bundle on Vercel unless
  // explicitly included here.
  outputFileTracingIncludes: {
    "/*": ["src/generated/prisma/**/*"],
  },
  // Vercel restores .next/cache/turbopack between deployments by
  // default (new in 16.3), which caused it to keep reusing a stale
  // trace computed before outputFileTracingIncludes existed — the
  // Prisma engine kept getting dropped from the deployed bundle even
  // after adding that config. Disabling this trades a bit of build
  // speed for builds that actually reflect the current config.
  experimental: {
    turbopackFileSystemCacheForBuild: false,
  },
};

export default withNextIntl(nextConfig);
