import { POST } from "@/app/api/auth/signup/route"
import signupInput from "@/lib/types/signupInput"
import { prismaMock } from "@/singleton"
import { ZodError } from "zod"

describe("signing up: one or more invalid fields", () => {
  test("returns a 400 Bad Request status code if one or more of 'username', 'email', 'password' and 'confirm password' are missing", async () => {
    prismaMock.user.findFirst.mockRejectedValue(
      new Error("Missing required fields")
    )

    let body: signupInput = {
      username: "",
      email: "",
      password: "",
      confPassword: "",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)

    body = {
      username: "john smith",
      email: "johnsmith@mail.com",
      password: "John^Smith123",
      confPassword: "",
    }

    request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the username contains less than 2 characters", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid username"))

    let body: signupInput = {
      username: "a",
      email: "johnsmith@mail.com",
      password: "John^Smith123",
      confPassword: "John^Smith123",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the username contains more than 30 characters", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid username"))

    let body: signupInput = {
      username: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      email: "johnsmith@mail.com",
      password: "John^Smith123",
      confPassword: "John^Smith123",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the email is in an invalid format", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid email"))

    let body: signupInput = {
      username: "john",
      email: "j",
      password: "John^Smith123",
      confPassword: "John^Smith123",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)

    body = {
      username: "john",
      email: "j@j",
      password: "John^Smith123",
      confPassword: "John^Smith123",
    }

    request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    response = await POST(request)

    expect(response.status).toBe(400)

    body = {
      username: "john",
      email: "j@j.c",
      password: "John^Smith123",
      confPassword: "John^Smith123",
    }

    request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password is less than 8 characters", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "Jj1234@",
      confPassword: "Jj1234@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password is more than 30 characters", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "Jj1234@aaaaaaaaaaaaaaaaaaaaaaaa",
      confPassword: "Jj1234@aaaaaaaaaaaaaaaaaaaaaaaa",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password does not contain a lowercase letter", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "JJJ1234@@",
      confPassword: "JJJ1234@@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password does not contain an uppercase letter", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "jjj1234@@",
      confPassword: "jjj1234@@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password does not contain a number letter", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "JJJJjjj@",
      confPassword: "JJJJjjj@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the password does not contain a special character from: ", async () => {
    prismaMock.user.findFirst.mockRejectedValue(new Error("Invalid password"))

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "Jjj1234567",
      confPassword: "Jjj1234567",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  test("returns a 400 Bad Request status code if the passwords do not match", async () => {
    prismaMock.user.findFirst.mockRejectedValue(
      new Error("Passwords do not match")
    )

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "JJjj1234@",
      confPassword: "JKjj1234@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(400)
  })

  // TODO
  test("[REMOVE] returns a 201 Created status code if the user submits information that is all valid", async () => {
    prismaMock.user.findFirst.mockResolvedValue(null)

    let body: signupInput = {
      username: "john",
      email: "johnsmith@mail.com",
      password: "JJjj1234@",
      confPassword: "JJjj1234@",
    }

    let request = new Request(`http://localhost/api/auth/signup`, {
      method: "POST",
      body: JSON.stringify(body),
    })

    let response = await POST(request)

    expect(response.status).toBe(201)
  })
})
