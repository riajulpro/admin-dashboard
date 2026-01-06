import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // You can add extra logic here if needed
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // Allow only authenticated users
        return !!token;
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/api/users/:path*", "/api/items/:path*"],
};
