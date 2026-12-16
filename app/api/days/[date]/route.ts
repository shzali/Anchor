import { Status } from "@/generated/prisma/enums"
import { prisma } from "@/client"
import { connect } from "http2"
import { NextRequest } from "next/server"

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ date: string }> }
) => {
  try {
    let date: any = (await params).date
    date = new Date(date)
    date.setUTCHours(0, 0, 0, 0)
    const userId = req.nextUrl.searchParams.get("userId")

    let data = await prisma.day.findFirst({
      where: { date, userId: userId as string },
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        tasks: true,
      },
    })
    // if (!data) {
    //   data = await prisma.day.create({
    //     data: { date: new Date(date) },
    //   })
    // }

    let reshapedData

    if (data) {
      // console.log("--- DATA ---")
      // console.dir(data, { depth: null })
      reshapedData = {
        date: data.date,
        categories: data.categories.map((category) => ({
          id: category.categoryId,
          name: category.category.name,
        })),
        tasks: data.tasks,
      }
    } else {
      reshapedData = {}
    }
    // console.log("RESHAPED DATA")
    // console.log(reshapedData)
    return Response.json(reshapedData, { status: 200 })
  } catch (err) {
    console.error(err)
    return Response.json(err, { status: 500 })
  }
}

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ date: string }> }
) => {
  try {
    let date: any = (await params).date
    date = new Date(date)
    date.setUTCHours(0, 0, 0, 0)

    const userId = req.nextUrl.searchParams.get("userId")
    const body = (await req.json()).planner
    // First it needs to find if the day already exists.
    // If it does then update it. Otherwise, create a new
    // day object in the database.
    let data = await prisma.day.findFirst({
      where: { date, userId: userId as string },
    })

    // if (!data) {
    //   data = await prisma.day.create({
    //     data: {}
    //   })
    // }

    // if (!data) {
    //   data = await prisma.day.create({
    //     data: {
    //       date: new Date(date),
    //       categories: {
    //         create: body.map((category) => ({
    //           id: category.id,
    //           name: category.name,
    //           tasks: {
    //             create: category.tasks.map((task) => ({
    //               id: task.id,
    //               description: task.description,
    //               status: Status.COMPLETE,
    //             })),
    //           },
    //         })),
    //       },
    //     },
    //     include: {
    //       categories: {
    //         include: {
    //           tasks: true,
    //         },
    //       },
    //     },
    //   })
    //   // data = await prisma.day.create({
    //   //   data: { date: new Date(date) },
    //   // })
    // }
  } catch (err) {
    console.error(err)
  }
}

export const PUT = async (
  req: NextRequest,
  { params }: { params: Promise<{ date: string }> }
) => {
  try {
    let date: any = (await params).date
    date = new Date(date)
    date.setUTCHours(0, 0, 0, 0)

    const body = await req.json()
    const userId = req.nextUrl.searchParams.get("userId") as string
    console.log(body)
    const tasks = body.tasks
    const categories = body.categories

    // If no date was initially created, then we want to create it
    const dateFound = await prisma.day.findFirst({
      where: {
        date,
        userId,
      },
    })

    if (dateFound) {
      console.log("DATE FOUND")
      for (let task of tasks) {
        const foundTask = await prisma.task.findFirst({
          where: {
            id: task.id,
            // Having the date here may be redundant, but I still implemented it here to provide extra assurance
            dayDate: date,
            userId,
          },
        })

        if (foundTask) {
          console.log("TASK FOUND")
          // Task was found, so update it
          console.log("UPDATING TASK")
          await prisma.task.update({
            where: {
              id: task.id,
              dayDate: date,
              userId,
            },
            data: {
              description: task.description,
              status: task.status,
            },
          })
        } else {
          // Task was not found, so create it
          console.log("TASK FOUND")
          await prisma.task.create({
            data: {
              id: task.id,
              description: task.description,
              status: task.status,
              day: {
                connect: { date_userId: { date, userId } },
              },
              category: {
                connect: { id: task.categoryId },
              },
              user: {
                connect: { id: userId },
              },
            },
          })
        }
      }
    } else {
      console.log("DATE NOT FOUND")
      console.log("CREATING DATE")
      await prisma.day.create({
        data: {
          date,
          userId,
        },
      })

      // await prisma.task.createMany({
      //   data:
      // })

      // TODO - create new categories

      console.log("CREATING CATEGORIES 1")
      await prisma.category.createMany({
        data: { ...categories, userId },
        skipDuplicates: true,
      })

      // Add categories

      console.log("CREATING CATEGORIES 2")
      for (let cat of categories) {
        await prisma.category.update({
          where: {
            id: cat.id,
            userId,
          },
          data: {
            days: {
              create: {
                day: {
                  connect: {
                    date_userId: {
                      date,
                      userId,
                    },
                  },
                },
              },
            },
          },
        })
      }

      console.log("CREATING TASKS")
      await prisma.task.createMany({
        data: { ...tasks, userId },
        skipDuplicates: true,
      })
    }

    // await prisma.day.update({
    //   where: {
    //     date: new Date(date)
    //   },
    //   data: {

    //   }
    // })
    // console.log("ATTEMPTING")
    // await prisma.categoryDay.create({
    //   data: {
    //     dayDate: new Date(date),
    //     categoryId,
    //   },
    // })
    console.log("SUCCESS")
    return Response.json({}, { status: 200 })
  } catch (err) {
    console.log("FAIL")
    console.error(err)
  }
}

/*

keep things simple for now

- create date
- create any new categories
- add categories to date
- add tasks

*/
