import { auth } from "@/auth"
import { Button } from "../ui/button"
import { signOut } from "next-auth/react"
import { useContext } from "react"
import { SessionContext } from "@/context/sessionContext"

const MenuBar = () => {
  const session = useContext(SessionContext)
  console.log("SESSION FROM MENUBAR")
  console.log(session)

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
