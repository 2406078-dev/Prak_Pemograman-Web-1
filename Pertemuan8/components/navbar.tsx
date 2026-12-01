import Link from "next/link"
import { getSession } from "@/lib/session"
import { logoutAction } from "@/actions/auth"

export default async function Navbar() {
  const session = await getSession()

  return (
    <nav className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white shadow-sm">P</span>
              <span className="font-semibold tracking-tight text-blue-950">P08</span>
            </Link>
            <span className="border-l border-blue-100 pl-2 text-xs uppercase tracking-wider text-slate-500">Sistem</span>
          </div>

          <div className="hidden items-center gap-1 md:flex">
            {!session ? (
              <>
                <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50">Masuk</Link>
                <Link href="/register" className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-800">Daftar</Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50">Dashboard</Link>
                <Link href="/users" className="rounded-lg px-3 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50">Daftar Pengguna</Link>
                <Link href="/dashboard/profile" className="rounded-lg px-3 py-2 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50">Profil</Link>
                <form action={logoutAction} className="inline">
                  <button type="submit" className="rounded-lg px-3 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50">Keluar</button>
                </form>
              </>
            )}
          </div>

          {session && (
            <div className="flex items-center gap-2">
              <span className="ml-2 hidden text-sm text-slate-600 capitalize lg:inline">{session.name}</span>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 capitalize">{session.role}</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
