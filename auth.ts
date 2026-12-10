
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import authConfig from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  secret: process.env.AUTH_SECRET,
  trustHost: true,

  providers: [
    Credentials({
      name: "Credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        try {
          const email = credentials?.email;
          const password = credentials?.password;

          if (
            typeof email !== "string" ||
            typeof password !== "string"
          ) {
            return null;
          }

          await connectDB();

          const user = await User.findOne({
            email: email.trim().toLowerCase(),
          });

          if (!user) return null;

          const valid = await bcrypt.compare(
            password,
            user.password
          );

          if (!valid) return null;

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
          };
        } catch (error) {
          console.error("AUTHENTICATION ERROR:", error);
          throw error;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },
});
