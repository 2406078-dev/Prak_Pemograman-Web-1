import { getSession } from "@/lib/session"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function UsersPage() {
  const session = await getSession()

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  })

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Daftar Pengguna</h1>
            <p className="text-slate-500 text-sm">Kelola data pengguna dalam sistem</p>
          </div>
          {session && (
            <Link href="/dashboard" className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Kembali ke Dashboard
            </Link>
          )}
        </div>

        <div className="bg-background rounded-xl border border-blue-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-blue-50 border-b border-blue-100">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">No</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Nama</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Email</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Role</th>
                <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Dibuat Pada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100 divide-blue-100">
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  Belum ada data pengguna.
                </td>
              </tr>
            ) : (
              users.map((user: { id: number; name: string; email: string; role: string; createdAt: Date }, index: number) => (
                <tr key={user.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-500">#{index + 1}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{user.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2 py-1 rounded border border-blue-100 text-slate-500 font-medium capitalize">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(user.createdAt).toLocaleDateString("id-ID")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Total data: {users.length} pengguna
        </p>
      </div>
    </div>
  )
}
