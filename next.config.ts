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
};

export default withNextIntl(nextConfig);
