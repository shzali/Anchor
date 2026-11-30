import { prisma } from "@/lib/prisma"

export const GET = async (req: Request) => {
  try {
    let data = await prisma.category.findMany()
    if (!data) {
      data = []
    }
    return Response.json(data, { status: 200 })
  } catch (err) {
    console.error(err)
  }
}

export const PUT = async (req: Request) => {
  try {
    const body = await req.json()
    const categories = body.categories
    const date = body.date
    console.log("--- IN PUT ---")
    console.log(body)
    const d = await prisma.day.upsert({
      where: {
        date,
      },
      update: {},
      create: {
        date: date,
      },
    })
    const result = await prisma.categoryDay.createMany({
      data: categories
        .filter((category) => category.isAdded)
        .map((category) => ({
          categoryId: category.id,
          dayDate: new Date(date),
        })),
      skipDuplicates: true,
    })
    return Response.json({ msg: "ok" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return Response.json({ msg: "error" }, { status: 500 })
  }
}

export const POST = async (req: Request) => {
  try {
    const body = await req.json()
    // body is of the format: {id: string, name: string}
    console.log("BODY--")
    console.log(body)
    await prisma.category.create({
      data: body,
    })
    return Response.json({ status: 200 })
  } catch (err) {
    console.error(err)
  }
}
