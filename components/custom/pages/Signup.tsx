"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "axios"
import { useState } from "react"
import { redirect, RedirectType } from "next/navigation"
import signupInput from "@/lib/types/signupInput"
import { InfoIcon } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface ErrorObject {
  origin?: string
  code: string
  minimum?: number
  format?: string
  path: string[]
  message: string
}

const SignUp = () => {
  const [input, setInput] = useState<signupInput>({
    username: "",
    email: "",
    password: "",
    confPassword: "",
  })

  const [errorMessages, setErrorMessages] = useState({
    username: [],
    email: [],
    password: [],
    confPassword: [],
  })

  const errorMessageStyle = "text-red-700 text-xs"

  const createAccount = async () => {
    let success = false
    try {
      const res = await axios.post(`/api/auth/signup`, input)

      console.log("OK")
      console.log(res.status)

      if (res.status === 201) {
        success = true
        const errMsgs = {
          username: [],
          email: [],
          password: [],
          confPassword: [],
        }
        setErrorMessages(errMsgs)
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const errors = JSON.parse(err.response?.data.message)

        const errMsgs = {
          username: [],
          email: [],
          password: [],
          confPassword: [],
        }

        errors.forEach((e: ErrorObject) => {
          errMsgs[e.path[0]].push(e.message)
        })

        setErrorMessages(errMsgs)
      }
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
            <div className="flex gap-3">
              <Label htmlFor="username">Username</Label>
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
              {errorMessages.username.map((msg) => (
                <p className={errorMessageStyle}>{msg}</p>
              ))}
            </div>
            <Input
              id="username"
              name="username"
              value={input.username}
              onChange={(e) => setInput({ ...input, username: e.target.value })}
            />
          </Field>
          <Field>
            <Label htmlFor="email">Email</Label>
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
                  <p>
                    Between 8 and 30 characters long
                    <br />
                    At least one uppercase letter
                    <br />
                    At least one lowercase letter
                    <br />
                    At least one number
                    <br />
                    At least one special character
                  </p>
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

          <Field>
            <Label htmlFor="confPassword">Confirm Password</Label>
            <div className="flex flex-col gap-2">
              {errorMessages.confPassword.map((msg) => (
                <p className={errorMessageStyle}>{msg}</p>
              ))}
            </div>
            <Input
              id="confPassword"
              name="confPassword"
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
