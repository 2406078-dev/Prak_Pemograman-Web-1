import Link from "next/link"
import { getSession } from "@/lib/session"

export default async function Home() {
  const session = await getSession()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
      <div className="max-w-3xl text-center bg-background rounded-2xl shadow-sm border border-blue-100 p-10">
        <h1 className="text-4xl font-bold text-foreground mb-4">Selamat Datang</h1>
        <p className="text-slate-500 text-lg mb-8">
          Sistem manajemen pengguna P08. Kelola daftar, masuk, dan keluar dari akun Anda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!session ? (
            <>
              <Link
                href="/login"
                className="flex-1 bg-blue-900 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="flex-1 border border-blue-200 text-blue-700 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors"
              >
                Daftar
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/dashboard"
                className="flex-1 bg-blue-900 text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Dashboard
              </Link>
              <Link
                href="/users"
                className="flex-1 border border-blue-200 text-blue-700 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors"
              >
                Daftar Pengguna
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
