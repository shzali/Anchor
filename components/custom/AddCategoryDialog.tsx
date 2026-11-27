import { useState } from "react"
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
  createCategory: (arg0: string) => void
  addCategory: (arg0: string, arg1: string) => void
}

const AddCategoryDialog = ({
  isAddCategoryOpen,
  setIsAddCategoryOpen,
  categories,
  createCategory,
  addCategory,
}: Props) => {
  const [categoryInput, setCategoryInput] = useState<string>("")

  // const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]
  // const frameworks = [
  //   { id: 1, name: "Next.js" },
  //   { id: 2, name: "SvelteKit" },
  //   { id: 3, name: "Nuxt.js" },
  //   { id: 4, name: "Remix" },
  //   { id: 5, name: "Astro" },
  // ]
  const anchor = useComboboxAnchor()
  console.log("CATEGORIES")
  console.log(categories)

  // const [selectedFrameworks, setSelectedFrameworks] = useState<string[]>([
  //   categories[0].name,
  // ])

  return (
    <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Category</DialogTitle>
        </DialogHeader>
        {/* <Combobox
          multiple
          autoHighlight
          items={categories}
          value={selectedFrameworks}
          onValueChange={setSelectedFrameworks}
        >
          <ComboboxChips ref={anchor} className="w-full max-w-xs">
            <ComboboxValue>
              {(values) => (
                <>
                  {console.log(values)}
                  {values.map((value: string) => (
                    <ComboboxChip key={value}>{value}</ComboboxChip>
                  ))}
                  <ComboboxChipsInput />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No items found.</ComboboxEmpty>
            <ComboboxList>
              {(item) => {
                console.log(item)
                return (
                  <ComboboxItem key={item.name} value={item.name}>
                    {item.name}
                  </ComboboxItem>
                )
              }}
            </ComboboxList>
          </ComboboxContent>
        </Combobox> */}
        {/* <Combobox
          multiple
          autoHighlight
          items={categories}
          defaultValue={[categories[0].id]}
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
                <ComboboxItem key={item.id} value={item.id}>
                  {item.name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox> */}
        {/* {categories.map((category) => (
          <Card
            onClick={() => addCategory(category.id, category.name)}
            className={`cursor-pointer bg-mist-${category.isAdded ? "800" : "900"}`}
            key={category.id}
          >
            <CardContent className="">{category.name}</CardContent>
          </Card>
        ))}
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
          <Button onClick={() => {}}>Create</Button>
        </FieldGroup> */}
      </DialogContent>
    </Dialog>
  )
}

export default AddCategoryDialog
