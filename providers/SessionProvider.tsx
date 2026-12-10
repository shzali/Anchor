import { auth } from "@/auth"
import { SessionContext } from "@/context/sessionContext"
import { redirect, RedirectType } from "next/navigation"

const SessionProvider = async ({ children }) => {
  const session = await auth()

  if (!session) {
    redirect("/login", RedirectType.replace)
  }

  return <SessionContext value={session}>{children}</SessionContext>
}

export default SessionProvider
