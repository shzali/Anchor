import { prisma } from "@/client"
import { saltAndHashPassword } from "@/lib/utils"
import { signUpSchema } from "@/lib/zod"
import { ZodError } from "zod"

export const POST = async (req: Request) => {
  try {
    const body = await req.json()

    const { username, email, password, confPassword } = body

    const result = await signUpSchema.parseAsync({
      username,
      email,
      password,
      confPassword,
    })

    console.log("RESULT")
    console.log(result)

    await prisma.user.create({
      data: {
        username: body.username,
        email: body.email,
        password: saltAndHashPassword(body.password),
      },
    })

    return Response.json({ msg: "ok" }, { status: 201 })
  } catch (err) {
    console.error(err)

    if (err instanceof ZodError) {
      return Response.json(err, { status: 400 })
    }
    return Response.json(err, { status: 500 })
  }
}
