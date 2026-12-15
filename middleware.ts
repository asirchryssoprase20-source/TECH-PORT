import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Refreshes the Supabase session and blocks /admin and /api/admin for anyone who is not the admin.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isApi = pathname.startsWith("/api/admin");
  if (pathname === "/admin/login") return NextResponse.next();
  const deny = () => isApi ? NextResponse.json({ error: "Unauthorized" }, { status: 401 }) : NextResponse.redirect(new URL("/admin/login", req.url));
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return deny();
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => { list.forEach(({ name, value }) => req.cookies.set(name, value)); res = NextResponse.next({ request: req }); list.forEach(({ name, value, options }) => res.cookies.set(name, value, options)); },
    },
  });
  const { data } = await sb.auth.getUser();
  if (data.user?.email?.toLowerCase() !== process.env.ADMIN_EMAIL?.toLowerCase()) return deny();
  return res;
}
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
