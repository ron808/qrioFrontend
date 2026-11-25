import type { NextConfig } from "next";

/**
 * Sent with every page. Nothing here limits what the app itself loads; they
 * stop other sites framing Qrio (so a page can't be dressed up to trick
 * someone into clicking inside it), keep links from leaking full page
 * addresses, and switch off device features Qrio never uses.
 */
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
