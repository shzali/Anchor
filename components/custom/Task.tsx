"use client"

import { useRef, useState } from "react"
import { Card, CardContent } from "../ui/card"
import ITask from "@/lib/types/task"
import TaskInput from "@/lib/types/taskInput"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import DeleteTaskDialog from "./DeleteTaskDialog"

interface Props {
  task: ITask
  changeTaskStatus: (arg0: string) => void
  setIsEditDialogOpen: (arg0: boolean) => void
  setTaskInput: (arg0: TaskInput) => void
  deleteTask: (arg0: string) => void
}

const badgeStyles = {
  PENDING: ["bg-cyan-950 text-cyan-500", "Pending"],
  COMPLETE: ["bg-green-950 text-green-500", "Complete"],
  PARTIALLY_COMPLETE: ["bg-yellow-950 text-yellow-500", "Partially Complete"],
  INCOMPLETE: ["bg-red-950 text-red-400", "Incomplete"],
}

const Task = ({
  task,
  changeTaskStatus,
  setIsEditDialogOpen,
  setTaskInput,
  deleteTask,
}: Props) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isDeleteTaskDialogOpen, setIsDeleteTaskDialogOpen] = useState(false)
  console.log("TASK")
  console.log(task)
  return (
    <>
      <Card
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="px-0 py-3"
        key={task.id}
      >
        <CardContent>
          <div className="flex justify-between">
            <Badge
              className={`${badgeStyles[task.status.toLocaleUpperCase()][0]} mb-3 cursor-pointer select-none`}
              onClick={() => changeTaskStatus(task.id)}
            >
              {badgeStyles[task.status][1]}
            </Badge>
            <div>
              {isHovered && (
                <div className="flex gap-1">
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => {
                      setIsEditDialogOpen(true)
                      setTaskInput(task)
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="xs"
                    variant="ghost"
                    className="text-red-400"
                    onClick={() => setIsDeleteTaskDialogOpen(true)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </div>
          </div>
          <p>{task.description}</p>
        </CardContent>
      </Card>
      <DeleteTaskDialog
        isDeleteTaskDialogOpen={isDeleteTaskDialogOpen}
        setIsDeleteTaskDialogOpen={setIsDeleteTaskDialogOpen}
        deleteTask={deleteTask}
        taskId={task.id}
      />
    </>
  )
}

export default Task
