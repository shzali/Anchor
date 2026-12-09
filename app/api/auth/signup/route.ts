import { prisma } from "@/client"
import { saltAndHashPassword } from "@/lib/utils"

export const POST = async (req: Request) => {
  try {
    const body = await req.json()

    await prisma.user.create({
      data: {
        username: body.username,
        email: body.email,
        password: saltAndHashPassword(body.password),
      },
    })

    return Response.json({ msg: "ok" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return Response.json(err, { status: 500 })
  }
}
