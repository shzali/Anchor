import { signIn } from "@/auth"
import { Button } from "../ui/button"

const LogInButton = () => {
  return (
    <Button
      onClick={async () => {
        "use server"
        await signIn()
      }}
    >
      Log In
    </Button>
  )
}

export default LogInButton
