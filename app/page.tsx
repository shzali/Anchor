import { auth, signOut } from "@/auth"
import Main from "@/components/custom/pages/Main"
import { Button } from "@/components/ui/button"
import { redirect, RedirectType } from "next/navigation"

const Home = async () => {
  const session = await auth()

  if (!session?.user) {
    redirect("/login", RedirectType.replace)
  }
  return (
    <>
      {/* <Button
        onClick={async () => {
          "use server"
          await signOut()
        }}
      >
        Log Out
      </Button> */}
      <Main session={session} />
    </>
  )
}

export default Home
