import NextAuth from "next-auth"

export const { auth: proxy } = NextAuth({ providers: [] })

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
