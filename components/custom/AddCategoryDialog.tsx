import { useEffect, useState } from "react"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import CategoryDB from "@/lib/types/categoryDB"
import { v4 as uuidv4 } from "uuid"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

interface Props {
  isAddCategoryOpen: boolean
  setIsAddCategoryOpen: (arg0: boolean) => void
  categories: CategoryDB[]
  allCategories: CategoryDB[]
  createCategory: (arg0: string) => void
  addCategory: (arg0: string, arg1: string) => void
  updateCategories: (arg0: CategoryDB[]) => void
}

const AddCategoryDialog = ({
  isAddCategoryOpen,
  setIsAddCategoryOpen,
  categories,
  allCategories,
  createCategory,
  addCategory,
  updateCategories,
}: Props) => {
  const [categoryInput, setCategoryInput] = useState<string>("")
  // ]
  const anchor = useComboboxAnchor()

  const [selectedCategories, setSelectedCategories] = useState<CategoryDB[]>([])

  useEffect(() => {
    setSelectedCategories(allCategories.filter((category) => category.isAdded))
  }, [allCategories, isAddCategoryOpen])

  return (
    <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Category</DialogTitle>
        </DialogHeader>
        <div className="flex gap-3">
          <Combobox
            multiple
            autoHighlight
            items={allCategories}
            value={selectedCategories}
            onValueChange={setSelectedCategories}
          >
            <ComboboxChips ref={anchor} className="w-full max-w-xs">
              <ComboboxValue>
                {(values) => (
                  <>
                    {values.map((value: CategoryDB) => (
                      <ComboboxChip key={value.id}>{value.name}</ComboboxChip>
                    ))}
                    <ComboboxChipsInput />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item.id} value={item}>
                    {item.name}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <Button onClick={() => updateCategories(selectedCategories)}>
            Update
          </Button>
        </div>
        <FieldGroup>
          <Field>
            <Label htmlFor="name">Name</Label>
            <div className="flex gap-3">
              <Input
                id="name"
                name="name"
                value={categoryInput}
                onChange={(e) => {
                  setCategoryInput(e.target.value)
                }}
              />
              <Button
                onClick={() => {
                  createCategory(categoryInput)
                  setCategoryInput("")
                }}
              >
                Create
              </Button>
            </div>
          </Field>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  )
}

export default AddCategoryDialog
