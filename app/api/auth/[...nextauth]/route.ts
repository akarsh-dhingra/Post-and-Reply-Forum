import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/", // optional: where unauthenticated users are sent to sign in
  },

  callbacks: {
    // @ts-ignore
    async redirect({ url, baseUrl }) {
      // Always redirect to /posts after successful login
      return `${baseUrl}/posts`;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
