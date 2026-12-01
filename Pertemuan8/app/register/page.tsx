"use client"

import { useActionState } from "react"
import { registerAction } from "@/actions/auth"

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, null)

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="max-w-md w-full bg-background rounded-xl shadow-sm border border-blue-100 p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Daftar Akun Baru</h1>
          <p className="text-slate-500 text-sm mt-2">Bergabunglah sekarang</p>
        </div>

        {state?.error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Nama Lengkap</label>
            <input
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-blue-200 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              placeholder="Masukkan nama"
            />
          </div>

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
            <label className="block text-sm font-medium text-foreground mb-1">NIM (opsional)</label>
            <input
              name="nim"
              type="text"
              className="w-full rounded-lg border border-blue-200 bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              placeholder="Masukkan NIM"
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
              placeholder="Minimal 6 karakter"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-900 text-white rounded-lg py-2 font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Sedang memproses..." : "Daftar"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun?{" "}
          <a href="/login" className="font-medium text-blue-900 hover:underline">Masuk di sini</a>
        </p>
      </div>
    </div>
  )
}
