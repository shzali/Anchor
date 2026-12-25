import Login from "@/components/custom/pages/Login"
import { Suspense } from "react"

const page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Login />
    </Suspense>
  )
}

export default page
