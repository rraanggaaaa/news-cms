import Link from "next/link";
import { loginAction } from "@/actions/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_25%),linear-gradient(135deg,_#020617_0%,_#0f172a_50%,_#111827_100%)] px-4 py-10 text-white sm:px-6">
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">News CMS</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">Login Admin</h1>
          <p className="mt-2 text-sm text-slate-300">
            Masukkan kredensial admin yang sudah Anda set di environment.
          </p>
        </div>

        <form action={loginAction} className="mt-8 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-200" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-3 text-sm text-slate-100 outline-none ring-0"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-200" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-3 text-sm text-slate-100 outline-none ring-0"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-cyan-400/20 px-4 py-3 font-medium text-cyan-100 transition hover:bg-cyan-400/30"
          >
            Masuk
          </button>
        </form>

        {params.error ? (
          <p className="mt-4 text-sm text-rose-300">Email atau password salah.</p>
        ) : null}

        <div className="mt-6 text-center text-sm text-slate-400">
          <Link href="/" className="text-cyan-300 hover:underline">
            Kembali ke homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
