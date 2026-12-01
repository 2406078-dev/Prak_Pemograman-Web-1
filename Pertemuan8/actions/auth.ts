"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/dist/client/components/navigation"
import { cookies } from "next/dist/server/request/cookies"

export async function registerAction(prevState: {error: string} | null, formData: FormData) {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const nim = formData.get("nim") as string
    const password = formData.get("password") as string

    if (!name || !email || !password) {
        return { error: "Nama, email, dan kata sandi wajib diisi." 

        }
    }

    if (password.length < 6) {
        return { error: "Kata sandi harus terdiri dari minimal 6 karakter." 

        }
    }

    if (!email.includes("@")) {
        return { error: "Format email tidak valid." 

        }

    }

    const existUser = await prisma.user.findUnique({where: {email}})
    if (existUser) {
        return { error: "Email sudah terdaftar. Silakan gunakan email lain."}
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
        data: {
            name,
            email,
            nim: nim || undefined,
            password: hashedPassword
        }
    })

    redirect("/login")
}


export async function loginAction(prevState: {error: string} | null, formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    if (!email || !password) {
        return { error: "Email dan kata sandi wajib diisi." 
        }
    }

    if (password.length < 6) {
        return { error: "Kata sandi harus terdiri dari minimal 6 karakter." 
        }
    }

    const user = await prisma.user.findUnique({where: {email}})
    if (!user) {
        return { error: "Email tidak terdaftar." 
        }
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return { error: "Kata sandi yang Anda masukkan salah." 
        }
    }

    const isMacth = await bcrypt.compare(password, user.password)
    if (!isMacth) {
        return { error: "Email atau kata sandi yang Anda masukkan salah." 
        }
    }

    const sessionPayload = JSON.stringify({
        id: user.id,
        name: user.name,
        nim: user.nim,
        email: user.email,
        role: user.role,
        loginAt: new Date().toISOString()
    })

    const cookieStore = await cookies()
    cookieStore.set("praktikum_session", sessionPayload, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
        path: "/"
    })
    
    redirect("/dashboard")


}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete("praktikum_session")
    redirect("/login")
}
