"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "axios"
import { useState } from "react"
import { redirect, RedirectType } from "next/navigation"

const SignUp = () => {
  const [input, setInput] = useState({
    username: "",
    email: "",
    password: "",
    confPassword: "",
  })

  const createAccount = async () => {
    let success = false
    try {
      const res = await axios.post(`/api/auth/signup`, input)

      console.log("OK")
      console.log(res.status)

      if (res.status === 200) {
        success = true
      }
    } catch (err) {
      console.error(err)
    }

    if (success) {
      redirect("/login?registered=true", RedirectType.push)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="flex min-h-screen flex-col gap-5 p-6">
        <p>SIGNUP</p>
        <FieldGroup>
          <Field>
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              name="username"
              value={input.username}
              onChange={(e) => setInput({ ...input, username: e.target.value })}
            />
          </Field>
          <Field>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={input.email}
              onChange={(e) => setInput({ ...input, email: e.target.value })}
            />
          </Field>
          <Field>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={input.password}
              onChange={(e) => setInput({ ...input, password: e.target.value })}
            />
          </Field>

          <Field>
            <Label htmlFor="confpassword">Confirm Password</Label>
            <Input
              id="confpassword"
              name="confpassword"
              type="password"
              value={input.confPassword}
              onChange={(e) =>
                setInput({ ...input, confPassword: e.target.value })
              }
            />
          </Field>
          <Button onClick={createAccount}>Register</Button>
        </FieldGroup>
        <Button
          variant="secondary"
          onClick={() => redirect("/login", RedirectType.replace)}
        >
          I already have an account
        </Button>
      </div>
    </div>
  )
}

export default SignUp
