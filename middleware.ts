import NextAuth from "next-auth";
import { authConfig } from "./src/auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Only run middleware on dashboard routes
  matcher: ["/dashboard/:path*"],
};
