import { prisma } from "@/client"
import { NextRequest } from "next/server"

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ taskId: string }> }
) => {
  try {
    const taskId = (await params).taskId
    const userId = req.nextUrl.searchParams.get("userId") as string
    const body = await req.json()
    await prisma.task.update({
      where: {
        id: taskId,
        userId,
      },
      data: {
        description: body.description,
        status: body.status,
      },
    })
    console.log("OK")
    return Response.json({ msg: "OK" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return Response.json(err, { status: 500 })
  }
}

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ taskId: string }> }
) => {
  try {
    const taskId = (await params).taskId
    const userId = req.nextUrl.searchParams.get("userId") as string
    await prisma.task.delete({
      where: {
        id: taskId,
        userId,
      },
    })

    return Response.json(
      { msg: "successfully deleted resource" },
      { status: 200 }
    )
  } catch (err) {
    console.error(err)
    return Response.json(err, { status: 500 })
  }
}
