import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/db";

// fix nextauth type in types/next-auth.d.ts
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { username: credentials.username },
          include: { group: true },
        });

        if (!user) throw new Error("ไม่พบผู้ใช้");
        if (credentials.password !== user.password)
          throw new Error("รหัสผ่านไม่ถูกต้อง");

        return {
          id: user.id,
          username: user.username,
          role: user.role,
          groupId: user.groupId,
          groupName: user.group?.name ?? null,
        };
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = user.username;
        token.role = user.role;
        token.groupId = user.groupId;
        token.groupName = user.groupName;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
        session.user.role = token.role as string | null;
        session.user.groupId = token.groupId as string | null;
        session.user.groupName = token.groupName as string | null;
      }
      return session;
    },
  },
};
