import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"

export default async function ProfilePage() {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profil Saya</h1>
            <p className="text-slate-500 text-sm">Informasi akun pengguna</p>
          </div>
          <a
            href="/dashboard"
            className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Kembali ke Dashboard
          </a>
        </div>

        <div className="bg-background rounded-xl border border-blue-100 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Nama Lengkap</p>
              <p className="text-foreground text-lg">{session.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">NIM</p>
              <p className="text-foreground text-lg">{session.nim ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Email</p>
              <p className="text-foreground text-lg">{session.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Hak Akses</p>
              <p className="text-foreground text-lg capitalize">{session.role}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">ID Pengguna</p>
              <p className="text-foreground text-lg">#{session.id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Terakhir Login</p>
              <p className="text-foreground text-lg">{new Date(session.loginAt).toLocaleString("id-ID")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
