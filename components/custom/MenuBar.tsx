import { auth } from "@/auth"
import { Button } from "../ui/button"
import { signOut } from "next-auth/react"
import { useContext, useState } from "react"
import { SessionContext } from "@/context/sessionContext"
import { Spinner } from "../ui/spinner"

const MenuBar = () => {
  const session = useContext(SessionContext)

  console.log("SESSION")
  console.log(session)

  const [isLoggingOut, setIsLoggingOut] = useState(false)

  return (
    <div className="flex justify-between bg-teal-950 pt-2 pr-4 pb-2 pl-4">
      <p>Hello, {session.user.username}</p>
      <Button
        disabled={isLoggingOut}
        size="xs"
        variant="ghost"
        onClick={() => {
          setIsLoggingOut(true)
          signOut()
        }}
      >
        {isLoggingOut ? (
          <>
            <Spinner />
            Logging out...
          </>
        ) : (
          "Log out"
        )}
      </Button>
    </div>
  )
}

export default MenuBar
