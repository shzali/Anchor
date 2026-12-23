import { signIn } from "@/auth"
import { loginSchema } from "@/lib/zod"
import { ZodError } from "zod"

export const POST = async (req: Request) => {
  try {
    const body = await req.json()

    const { email, password } = body

    await loginSchema.parseAsync({ email, password })

    const res = await signIn("credentials", { ...body, redirect: false })

    console.log("--- RES ---")
    console.log(res)

    if (!res.error) {
      return Response.json({ message: "OK" }, { status: 200 })
    }
  } catch (err) {
    console.log(err)
    if (err instanceof ZodError) {
      console.log("Is a zod error")
      return Response.json(err, { status: 400 })
    }
    return Response.json(err, { status: 500 })
  }
}
