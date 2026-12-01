"use client"

import { useActionState } from "react"
import { loginAction } from "@/actions/auth"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null)

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="max-w-md w-full bg-background rounded-xl shadow-sm border border-blue-100 p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Masuk ke Akun</h1>
          <p className="text-slate-500 text-sm mt-2">Selamat datang kembali</p>
        </div>

        {state?.error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-blue-200 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              placeholder="nama@contoh.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              className="w-full rounded-lg border border-blue-200 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-900 text-white rounded-lg py-2 font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Sedang memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?{" "}
          <a href="/register" className="font-medium text-blue-900 hover:underline">Daftar di sini</a>
        </p>
      </div>
    </div>
  )
}
