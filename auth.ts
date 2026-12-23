import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { loginSchema } from "./lib/zod"
import { saltAndHashPassword } from "./lib/utils"
import { prisma } from "./client"
import { ZodError } from "zod"
import bcrypt from "bcryptjs"
import { JWT } from "next-auth/jwt"

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "johndoe@gmail.com",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
        },
      },
      authorize: async (credentials) => {
        try {
          console.log("OK")
          let user = null
          console.log("1")
          console.log(credentials)
          const { email, password } = credentials
          console.log("2")
          const pwHash = saltAndHashPassword(password)
          console.log("3")
          user = await prisma.user.findFirst({
            where: {
              email,
            },
          })

          console.log("4")
          if (!user) {
            throw new Error("Invalid credentials")
          }

          console.log("5")
          console.log(user)
          const isValid = await bcrypt.compare(password, user.password)
          console.log("6")

          if (!isValid) {
            throw new Error("Invalid credentials")
          }
          console.log("SUCCESS")
          return user
        } catch (err) {
          if (err instanceof ZodError) {
            console.log("FAIL")
            return null
          }
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      console.log("JWT CALLBACK")
      console.log("USER:", user)
      console.log("TOKEN:", token)

      if (user) {
        token.id = user.id
        token.username = user.username
      }
      return token
    },
    session({ session, token }) {
      console.log("SESSION CALLBACK")
      console.log("TOKEN:", token)
      session.user.id = token.id
      session.user.username = token.username
      return session
    },
  },
})
