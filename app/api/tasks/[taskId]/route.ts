import { prisma } from "@/client"

export const PUT = async (
  req: Request,
  { params }: { params: Promise<{ taskId: string }> }
) => {
  try {
    const taskId = (await params).taskId
    const body = await req.json()
    await prisma.task.update({
      where: {
        id: taskId,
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
  req: Request,
  { params }: { params: Promise<{ taskId: string }> }
) => {
  try {
    const taskId = (await params).taskId
    await prisma.task.delete({
      where: {
        id: taskId,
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
