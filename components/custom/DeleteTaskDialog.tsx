"use client"

import { Button } from "../ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"

interface Props {
  isDeleteTaskDialogOpen: boolean
  setIsDeleteTaskDialogOpen: (arg0: boolean) => void
  deleteTask: (arg0: string) => void
  taskId: string
}

interface CategoriesSelect {
  label: string
  value: string
}

const DeleteTaskDialog = ({
  isDeleteTaskDialogOpen,
  setIsDeleteTaskDialogOpen,
  deleteTask,
  taskId,
}: Props) => {
  return (
    <Dialog
      open={isDeleteTaskDialogOpen}
      onOpenChange={setIsDeleteTaskDialogOpen}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Task</DialogTitle>
        </DialogHeader>
        <p>Are you sure you want to delete this task?</p>
        <FieldGroup className="flex flex-row">
          <Button
            variant="outline"
            onClick={() => {
              setIsDeleteTaskDialogOpen(false)
            }}
          >
            No
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              setIsDeleteTaskDialogOpen(false)
              deleteTask(taskId)
            }}
          >
            Yes
          </Button>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteTaskDialog
