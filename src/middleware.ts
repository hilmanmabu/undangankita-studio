import { NextResponse, type NextRequest } from "next/server";

const SUBDOMAIN_TO_TEMPLATE: Record<string, string> = {
  "sample-jawa": "adat-klasik-jawa",
  "sample-minimalis": "minimalis-modern",
  "sample-floral": "floral-garden-romantis",
  "sample-ultah": "ulang-tahun-anak-ceria",
};

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const subdomain = host.split(".")[0]?.toLowerCase() || "";
  const { pathname } = request.nextUrl;

  // Skip Next.js internals and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // If accessed via a dedicated sample subdomain (e.g. sample-jawa.vercel.app or sample-jawa-undangankita.vercel.app)
  const matchedEntry = Object.entries(SUBDOMAIN_TO_TEMPLATE).find(([prefix]) =>
    subdomain.startsWith(prefix)
  );
  if (matchedEntry && pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/sample/${matchedEntry[1]}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
