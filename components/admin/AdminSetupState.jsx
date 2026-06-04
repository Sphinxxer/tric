import Link from "next/link";

export default function AdminSetupState({
  title = "Connect Supabase to continue",
  message = "Connect Supabase to start viewing applications.",
}) {
  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="container-shell">
        <div className="rounded-lg border border-[#DDEAF3] bg-white p-6 shadow-sm">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#0077B6]">
            Admin setup
          </p>
          <h1 className="mt-3 text-3xl font-black text-[#061A2E]">{title}</h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#5F6B7A]">{message}</p>
          <div className="mt-6 rounded-md bg-[#EAF8FF] p-4 text-sm font-bold leading-6 text-[#061A2E]">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, then run the schema in
            Supabase before using admin records.
          </div>
          <Link
            href="/"
            className="focus-ring mt-6 inline-flex min-h-11 items-center rounded-md bg-[#061A2E] px-4 text-sm font-black text-white"
          >
            Back to website
          </Link>
        </div>
      </div>
    </section>
  );
}
