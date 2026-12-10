import { auth } from "@/auth"
import { Button } from "../ui/button"
import { signOut } from "next-auth/react"

const MenuBar = () => {
  return (
    <div className="flex justify-between bg-teal-950 pt-2 pr-4 pb-2 pl-4">
      <p>Hello</p>
      <Button size="xs" variant="ghost" onClick={() => signOut()}>
        Log Out
      </Button>
    </div>
  )
}

export default MenuBar
