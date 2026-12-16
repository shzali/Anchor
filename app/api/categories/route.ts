import { prisma } from "@/lib/prisma"
import { NextRequest } from "next/server"

export const GET = async (req: NextRequest) => {
  try {
    const userId = req.nextUrl.searchParams.get("userId")
    let data = await prisma.category.findMany({ where: { userId: userId! } })
    if (!data) {
      data = []
    }
    return Response.json(data, { status: 200 })
  } catch (err) {
    console.error(err)
  }
}

export const PUT = async (req: NextRequest) => {
  try {
    const body = await req.json()
    const userId = req.nextUrl.searchParams.get("userId") as string
    const categories = body.categories
    const date = new Date(body.date)

    date.setUTCHours(0, 0, 0, 0)

    const d = await prisma.day.upsert({
      where: {
        date_userId: {
          date,
          userId,
        },
      },
      update: {},
      create: {
        date,
        userId,
      },
    })

    console.log("d")
    console.log(d)
    const result = await prisma.categoryDay.createMany({
      data: categories
        .filter((category) => category.isAdded)
        .map((category) => ({
          categoryId: category.id,
          dayId: d.id,
          userId,
        })),

      skipDuplicates: true,
    })
    return Response.json({ msg: "ok" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return Response.json({ msg: "error" }, { status: 500 })
  }
}

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json()
    const userId = req.nextUrl.searchParams.get("userId") as string
    const newCategory = body.newCategory
    const date = new Date(body.date)

    date.setUTCHours(0, 0, 0, 0)
    console.log("BEFORE")
    const a = await prisma.day.upsert({
      where: {
        date_userId: {
          date,
          userId,
        },
      },
      update: {},
      create: {
        date,
        userId,
      },
    })

    console.log("-----a----")
    console.log(a)
    await prisma.category.create({
      data: { ...newCategory, userId },
    })
    await prisma.categoryDay.create({
      data: {
        dayId: a.id,
        categoryId: newCategory.id,
        userId,
      },
    })
    return Response.json({ status: 200 })
  } catch (err) {
    console.error(err)
  }
}
