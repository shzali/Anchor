import { prisma } from "@/client"
import { NextRequest } from "next/server"

// For updating multiple tasks at once.
export const PUT = async (req: NextRequest) => {
  try {
    const tasks = await req.json()
    const userId = req.nextUrl.searchParams.get("userId") as string
    await prisma.$transaction(async (tx) => {
      for (const t of tasks) {
        await tx.task.update({
          where: {
            id: t.id,
            userId,
          },
          data: t,
        })
      }
    })
  } catch (err) {
    console.error(err)
    return Response.json("", { status: 500 })
  }
}
