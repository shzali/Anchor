import { prisma } from "@/client"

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
