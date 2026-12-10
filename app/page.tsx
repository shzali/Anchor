import { auth, signOut } from "@/auth"
import Main from "@/components/custom/pages/Main"
import { Button } from "@/components/ui/button"
import SessionProvider from "@/providers/SessionProvider"
import { redirect, RedirectType } from "next/navigation"

const Home = async () => {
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
      <SessionProvider>
        <Main />
      </SessionProvider>
    </>
  )
}

export default Home
