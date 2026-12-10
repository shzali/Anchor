"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { v4 as uuidv4 } from "uuid"
import Task from "@/components/custom/Task"
import Category from "@/lib/types/category"
import ITask from "@/lib/types/task"
import DateNavigation from "@/components/custom/DateNavigation"
import NewTaskDialog from "@/components/custom/NewTaskDialog"
import EditTaskDialog from "@/components/custom/EditTaskDialog"
import axios from "axios"
import { prisma } from "@/lib/prisma"
import AddCategoryDialog from "../AddCategoryDialog"
import CategoryDB from "@/lib/types/categoryDB"
import { Card, CardContent } from "@/components/ui/card"
import TaskInput from "@/lib/types/taskInput"
import TaskType from "@/lib/types/task"
import { auth } from "@/auth"
import MenuBar from "../MenuBar"

interface TaskDB {
  id: string
  description: string
  status: string
  dayDate: Date
  categoryId: string
}

const Main = ({ session }) => {
  const [date, setDate] = useState(new Date())
  // 'categoryId' holds the id of the category for which the task is being added.
  // 'taskId' is used only when editing a task. It is not needed when adding a new task.
  const [taskInput, setTaskInput] = useState({
    categoryId: "",
    taskId: "",
    description: "",
    status: "PENDING",
  })

  console.log("SESSION FROM MAIN")
  console.log(session)
  const [isNewDialogOpen, setIsNewDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false)

  // REDUNDANT
  const [planner, setPlanner] = useState<Category[]>([
    {
      id: "fc6756b8-21d3-4185-a5d7-93fc062a4ad1",
      name: "Project",
      tasks: [
        {
          id: "e747c3c0-643a-4816-8da0-7a5a3650f57a",
          description: "30 mins oihuiguighj iu ihuihuiohub oiuhoihukbhioh",
          status: "pending",
        },
        {
          id: "87216cb1-125d-4b73-a29d-fa7e39270d4c",
          description: "30 mins",
          status: "pending",
        },
      ],
    },
    {
      id: "c145df6e-856d-4f1c-a350-7a4ac653dbfc",
      name: "Jobs",
      tasks: [
        {
          id: "16cd27de-d372-43c6-bedd-2a44623db52f",
          description: "30 mins",
          status: "pending",
        },
        {
          id: "48179bca-186b-4004-b99f-d1be1dfe46c2",
          description: "30 mins",
          status: "complete",
        },
      ],
    },
    {
      id: "bc321e4e-d240-4293-8d0f-cd48736a00c5",
      name: "Personal Learning",
      tasks: [
        {
          id: "090e0431-6469-404b-adbc-1ce8144b3b71",
          description: "30 mins",
          status: "incomplete",
        },
      ],
    },
    {
      id: "5d5996f3-b171-450d-b00a-60a26390d9b2",
      name: "Gym/Exercises",
      tasks: [
        {
          id: "44b22a66-7582-4eec-bd5d-3c60b53457de",
          description: "30 mins",
          status: "partially complete",
        },
        {
          id: "7f2b381f-e54d-442f-b1d9-cccb5f6b5e8e",
          description: "30 mins",
          status: "pending",
        },
      ],
    },
  ])

  // ---

  // Holds the categories
  const [categories, setCategories] = useState<CategoryDB[]>([])
  const [tasks, setTasks] = useState<TaskDB[]>([])

  // Holds all categories, even ones not added to the day
  const [allCategories, setAllCategories] = useState<CategoryDB[]>([])

  // A user can update the status of multiple tasks in quick succession. Instead of updating
  // the db after each change, the system uses this state to keep track of the ids of the tasks
  // that have been updated, and then after some time has passed after the last change, it will
  // update all these in one go.
  const updatedTasks = useRef<string[]>([])

  const timer = useRef(null)
  const isTimerOn = useRef(false)

  const getDayData = async () => {
    try {
      const res = await axios.get(`/api/days/${date}`)
      if (res.status === 200) {
        if (Object.keys(res.data).length > 0) {
          const data = res.data
          const cats: CategoryDB[] = data.categories
          setCategories(data.categories)
          setTasks(data.tasks)

          try {
            const res = await axios.get(`/api/categories`)
            if (res.status === 200) {
              const modifiedCategories = res.data.map(
                (category: CategoryDB) => {
                  return {
                    id: category.id,
                    name: category.name,
                    isAdded: cats.some((cat) => cat.id === category.id)
                      ? true
                      : false,
                  }
                }
              )
              setAllCategories(modifiedCategories)
            }
          } catch (err) {
            console.error(err)
          }
        } else {
          setCategories([])
          setTasks([])
          try {
            const res = await axios.get(`/api/categories`)
            if (res.status === 200) {
              const modifiedCategories = res.data.map(
                (category: CategoryDB) => {
                  return {
                    id: category.id,
                    name: category.name,
                    isAdded: false,
                  }
                }
              )
              setAllCategories(modifiedCategories)
            }
          } catch (err) {
            console.error(err)
          }
        }
      }
    } catch (err) {
      console.error(err)
    }
  }

  console.log("CATEGORIES")
  console.log(categories)
  console.log("ALL CATEGORIES")
  console.log(allCategories)

  useEffect(() => {
    getDayData()
  }, [])

  const saveData = async () => {
    try {
      const res = await axios.put(`/api/days/${date}`, {
        tasks,
        categories,
        allCategories,
      })
    } catch (err) {
      console.error(err)
    }
  }

  const changeTaskStatus = (taskId: string) => {
    let t
    const newTasks = [...tasks].map((task) => {
      if (task.id === taskId) {
        t = task
        if (task.status === "PENDING") {
          task.status = "COMPLETE"
        } else if (task.status === "COMPLETE") {
          task.status = "PARTIALLY_COMPLETE"
        } else if (task.status === "PARTIALLY_COMPLETE") {
          task.status = "INCOMPLETE"
        } else {
          task.status = "PENDING"
        }
      }
      return task
    })

    setTasks(newTasks)

    const includesTaskId = updatedTasks.current.includes(taskId)
    if (!includesTaskId) {
      console.log("DOES NOT INCLUDE TASK")
      updatedTasks.current = [...updatedTasks.current, taskId]
    } else {
      console.log("INCLUDES TASK")
    }

    // Debouncing - only update task's status in database if 1.5 seconds passed without changing it
    // Will come back to this later

    if (t) {
      if (isTimerOn.current) {
        clearTimeout(timer.current)
      }
      isTimerOn.current = true
      timer.current = setTimeout(() => updateTaskDB(t), 1500)
    }
  }

  const bulkUpdateTasksDB = async () => {
    const newTasks = tasks.filter((task) =>
      updatedTasks.current.includes(task.id)
    )

    try {
      const res = await axios.put(`/api/tasks/bulk`, newTasks)
    } catch (err) {
      console.error(err)
    }
    updatedTasks.current = []
  }

  // const debounceChangeStatusDB = () => {
  //   if (isTimerOn.current) {
  //     clearTimeout(timer.current)
  //   }
  //   isTimerOn.current = true
  //   timer.current = setTimeout(() => changeTaskStatus(task.id), 1500)
  // }

  const createTask = async (task: TaskType) => {
    try {
      task = { ...task, id: uuidv4(), status: "PENDING", dayDate: date }
      const res = await axios.post("/api/tasks", task)

      if (res.status === 200 || res.status === 201) {
        setTasks([...tasks, task])
        setIsNewDialogOpen(false)
      }
    } catch (err) {
      console.error(err)
    }
  }

  // const addTask = async () => {
  //   if (taskInput.categoryId !== "" && taskInput.description !== "") {
  //     // const newTask: ITask = {
  //     //   id: uuidv4(),
  //     //   description: taskInput.description,
  //     //   status: "pending",
  //     // }

  //     const newTask: TaskDB = {
  //       id: uuidv4(),
  //       description: taskInput.description,
  //       status: "pending",
  //       dayDate: date,
  //       categoryId: taskInput.categoryId,
  //     }

  //     // const newPlanner = [...planner].map((category) => {
  //     //   if (category.id === taskInput.categoryId) {
  //     //     return {
  //     //       ...category,
  //     //       tasks: [...category.tasks, newTask],
  //     //     }
  //     //   }
  //     //   return category
  //     // })
  //     // setPlanner(newPlanner)
  //     setTasks([...tasks, newTask])
  //     setIsNewDialogOpen(false)

  //     try {
  //       const res = await axios.put(`/api/tasks`, newTask)
  //     } catch (err) {
  //       console.error(err)
  //     }
  //   }
  // }

  const updateTask = async (t: ITask) => {
    if (t.categoryId !== "" && t.description !== "") {
      const updatedTasks = tasks.map((task) => {
        if (t.id == task.id) {
          return t
        }
        return task
      })
      setTasks(updatedTasks)
      setIsEditDialogOpen(false)
      updateTaskDB(t)
    }
  }

  const updateTaskDB = async (task: ITask) => {
    try {
      const res = await axios.put(`/api/tasks/${task.id}`, task)
    } catch (err) {
      console.error(err)
    }
  }

  const createCategory = async (newCategoryName: string) => {
    try {
      const newCategory: CategoryDB = { id: uuidv4(), name: newCategoryName }
      const res = await axios.post(`/api/categories`, { newCategory, date })
      if (res.status === 200) {
        console.log("CREATED!")
        // setCategories([...allCategories, newCategory])
        setAllCategories([...allCategories, { ...newCategory, isAdded: true }])
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Add already-created categories to the day
  const updateCategories = async (selectedCategories: CategoryDB[]) => {
    selectedCategories = selectedCategories.map((cat) => ({
      ...cat,
      isAdded: true,
    }))
    setCategories(selectedCategories)

    const allUpdatedCategories = allCategories.map((cat) => {
      const included = selectedCategories.some((c) => c.id === cat.id)
      if (included) {
        return { ...cat, isAdded: true }
      } else {
        return { ...cat, isAdded: false }
      }
    })

    setAllCategories(allUpdatedCategories)

    try {
      const res = await axios.put(`/api/categories`, {
        categories: selectedCategories,
        date,
      })
    } catch (err) {
      console.error(err)
    }
  }

  // Simply adds an existing category to a page. Not involved in creating a category.
  const addCategory = async (categoryId: string, categoryName: string) => {
    // Put a check to only do this if the category has not already been added
    const isAdded = categories.find((cat) => cat.id === categoryId)
    if (!isAdded) {
      setCategories([...categories, { id: categoryId, name: categoryName }])
      const updatedCategories = allCategories.map((cat) => {
        if (cat.id === categoryId) {
          return { id: cat.id, name: cat.name, isAdded: true }
        }
        return cat
      })
      setAllCategories(updatedCategories)
    }
    // try {
    //   const res = await axios.put(`/api/days/${date}`, { categoryId })
    //   if (res.status === 200) {
    //     const newCategories = [...allCategories].map((category) => {
    //       if (category.id === categoryId) {
    //         return { ...category, isAdded: true }
    //       }
    //       return category
    //     })
    //     setAllCategories(newCategories)
    //     setCategories([
    //       ...categories,
    //       { id: categoryId, name: categoryName, isAdded: true },
    //     ])
    //   }
    // } catch (err) {
    //   console.error(err)
    // }
  }

  const deleteTask = async (taskId: string) => {
    try {
      const res = await axios.delete(`/api/tasks/${taskId}`)
      if (res.status === 200) {
        const newTasks = tasks.filter((task) => task.id !== taskId)
        setTasks(newTasks)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const changeDate = async (date: Date) => {
    setDate(date)
    getDayData()
  }

  return (
    <div className="mx-auto max-w-2xl">
      <MenuBar />
      <div className="flex min-h-screen flex-col gap-5 p-6">
        <DateNavigation date={date} changeDate={changeDate} />
        {/* <Button className="self-start" variant="secondary" onClick={saveData}>
          Save
        </Button> */}
        <NewTaskDialog
          // addTask={addTask}
          createTask={createTask}
          isNewDialogOpen={isNewDialogOpen}
          setIsNewDialogOpen={setIsEditDialogOpen}
          // setTaskInput={setTaskInput}
          // taskInput={taskInput}
          allCategories={allCategories}
        />
        <EditTaskDialog
          isEditDialogOpen={isEditDialogOpen}
          setIsEditDialogOpen={setIsEditDialogOpen}
          taskInput={taskInput}
          setTaskInput={setTaskInput}
          updateTask={updateTask}
        />
        {/* <EditTaskDialog 
          isEditDialogOpen={isEditDialogOpen}
          setIsEditDialogOpen={setIsEditDialogOpen}
          setTaskInput={setTaskInput}
          taskInput={taskInput}
          updateTask={updateTask}
        /> */}
        <AddCategoryDialog
          isAddCategoryOpen={isAddCategoryOpen}
          setIsAddCategoryOpen={setIsAddCategoryOpen}
          categories={categories}
          allCategories={allCategories}
          createCategory={createCategory}
          addCategory={addCategory}
          updateCategories={updateCategories}
        />
        <Button
          className="self-start"
          variant="outline"
          onClick={() => setIsAddCategoryOpen(true)}
        >
          + Add Category
        </Button>
        <div className="flex flex-col gap-17">
          {categories.map((category) => (
            <Card key={category.id} className="bg-neutral-950">
              <CardContent>
                <p className="text-2xl">{category.name}</p>
                <div className="mt-5 flex flex-col gap-4">
                  {tasks.map((task) => {
                    console.log("gyu")
                    console.log(task)
                    if (task.categoryId === category.id) {
                      // return <p key={task.id}>{task.description}</p>
                      return (
                        <Task
                          key={task.id}
                          task={{
                            id: task.id,
                            description: task.description,
                            status: task.status,
                            categoryId: task.categoryId,
                          }}
                          changeTaskStatus={changeTaskStatus}
                          setIsEditDialogOpen={setIsEditDialogOpen}
                          deleteTask={deleteTask}
                          setTaskInput={setTaskInput}
                        />
                      )
                    }
                  })}
                </div>
                <Button
                  variant="outline"
                  onClick={() => setIsNewDialogOpen(true)}
                  className="mt-5"
                >
                  + Add Task
                </Button>
              </CardContent>
            </Card>
          ))}
          {/* {planner.map((category) => (
          <div key={category.id}>
            <p className="mb-3 font-bold uppercase">{category.name}</p>
            <div className="flex flex-col gap-3">
              {category.tasks.map((task) => (
                <Task
                  key={task.id}
                  category={category}
                  task={task}
                  changeTaskStatus={changeTaskStatus}
                  setIsEditDialogOpen={setIsEditDialogOpen}
                  setTaskInput={setTaskInput}
                />
              ))}
            </div>
          </div>
        ))} */}
        </div>
      </div>
    </div>
  )
}

export default Main
