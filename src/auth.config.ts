import type { NextAuthConfig } from "next-auth";

// Edge-safe config (no Prisma, no bcrypt) — imported by middleware.
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) {
        return isLoggedIn; // redirect unauthenticated users to /login
      }
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
