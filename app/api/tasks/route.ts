import { prisma } from "@/client"
import { Status } from "@/generated/prisma/enums"
import { NextRequest } from "next/server"

export const POST = async (req: NextRequest) => {
  try {
    // TODO - check for bad input
    const userId = req.nextUrl.searchParams.get("userId") as string
    const body = await req.json()

    const date = new Date(body.dayDate)

    date.setUTCHours(0, 0, 0, 0)

    console.log("--BODY")
    console.log(body)

    if (
      !body.id ||
      !body.description ||
      !body.status ||
      !body.categoryId ||
      !body.dayDate
    ) {
      return Response.json(
        { error: "Missing required field(s)" },
        { status: 400 }
      )
    }

    const data = await prisma.task.create({
      data: {
        id: body.id,
        description: body.description,
        status: body.status,
        day: {
          connect: { date_userId: { date, userId } },
        },
        category: {
          connect: { id: body.categoryId },
        },
        user: {
          connect: { id: userId },
        },
      },
    })

    return Response.json(data, { status: 201 })
  } catch (err) {
    console.error(err)
    return Response.json("", { status: 500 })
  }
}

export const PUT = async (req: NextRequest) => {
  try {
    // const date = (await params).date
    const body = await req.json()
    const userId = req.nextUrl.searchParams.get("userId") as string
    const date = new Date(body.date)

    date.setUTCHours(0, 0, 0, 0)
    // console.log("------BODY")
    // console.log(body)
    console.log("----BODY")
    const a = await prisma.task.create({
      data: {
        id: body.id,
        description: body.description,
        status: body.status,
        day: {
          connect: { date_userId: { date, userId } },
        },
        category: {
          connect: { id: body.categoryId },
        },
        user: {
          connect: { id: userId },
        },
      },
    })
    return Response.json({}, { status: 200 })
  } catch (err) {
    console.log("FAIL")
    console.error(err)
  }
}
