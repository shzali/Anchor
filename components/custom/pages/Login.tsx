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
import axios from "axios"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"

const Login = () => {
  const [input, setInput] = useState({ email: "", password: "" })
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  const [errorMessages, setErrorMessages] = useState({
    email: [],
    password: [],
  })

  const searchParams = useSearchParams()
  const hasRegistered = searchParams.get("registered")

  const errorMessageStyle = "text-red-700 text-xs"

  const handleSignin = async () => {
    let success = false
    try {
      const res = await axios.post(`/api/auth/login`, input)

      if (res.status === 200) {
        success = true
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log("a")
        const errors = JSON.parse(err.response?.data.message)

        const errMsgs = {
          email: [],
          password: [],
        }

        errors.forEach((e: ErrorObject) => {
          errMsgs[e.path[0]].push(e.message)
        })

        setErrorMessages(errMsgs)
      }
    }

    if (success) {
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
            <div className="flex gap-3">
              <Label htmlFor="email">Email</Label>
              <Tooltip>
                <TooltipTrigger>
                  <InfoIcon width="14" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Between 2 and 30 characters long</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="flex flex-col gap-2">
              {errorMessages.email.map((msg) => (
                <p className={errorMessageStyle}>{msg}</p>
              ))}
            </div>

            <Input
              id="email"
              name="email"
              type="email"
              value={input.email}
              onChange={(e) => setInput({ ...input, email: e.target.value })}
            />
          </Field>
          <Field>
            <div className="flex gap-3">
              <Label htmlFor="password">Password</Label>
              <Tooltip>
                <TooltipTrigger>
                  <InfoIcon width="14" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Between 2 and 30 characters long</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="flex flex-col gap-2">
              {errorMessages.password.map((msg) => (
                <p className={errorMessageStyle}>{msg}</p>
              ))}
            </div>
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
