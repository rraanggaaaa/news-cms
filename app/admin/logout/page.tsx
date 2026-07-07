import { logoutAction } from "@/actions/auth";

export default function LogoutPage() {
  return (
    <form action={logoutAction}>
      <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
        Logout
      </button>
    </form>
  );
}
