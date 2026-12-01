import { cookies } from "next/headers"

export type SessionUser = {
  id: number
  name: string
  nim: string | null
  email: string
  role: string
  loginAt: string
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const value = cookieStore.get("praktikum_session")?.value
  if (!value) return null
  try {
    return JSON.parse(value) as SessionUser
  } catch {
    return null
  }
}
