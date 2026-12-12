"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { signIn } from "next-auth/react"
import { useState } from "react"
import LogInButton from "../LogInButton"
import { redirect, RedirectType, useSearchParams } from "next/navigation"
import { Spinner } from "@/components/ui/spinner"

const Login = () => {
  const [input, setInput] = useState({ email: "", password: "" })
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const searchParams = useSearchParams()
  const hasRegistered = searchParams.get("registered")

  const handleSignin = async () => {
    const res = await signIn("credentials", { ...input, redirect: false })
    if (!res.error) {
      redirect("/", RedirectType.replace)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="flex min-h-screen flex-col gap-5 p-6">
        <p>LOGIN</p>
        {hasRegistered && (
          <p>Account creation successful - you may now log in.</p>
        )}
        <FieldGroup>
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
          {/* <LogInButton /> */}
          <Button
            disabled={isLoggingIn}
            onClick={() => {
              setIsLoggingIn(true)
              handleSignin()
            }}
          >
            {isLoggingIn ? (
              <>
                <Spinner />
                Logging in...
              </>
            ) : (
              "Log In"
            )}
          </Button>
        </FieldGroup>
        <Button
          variant="secondary"
          onClick={() => redirect("/signup", RedirectType.replace)}
        >
          I don't have an account
        </Button>
      </div>
    </div>
  )
}

export default Login
