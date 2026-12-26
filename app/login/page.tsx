import { Suspense } from "react";
import { login, signup } from "./actions";

async function FormMessage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;
  if (!message) return null;
  return <p className="text-sm text-red-600">{message}</p>;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form className="flex w-full max-w-sm flex-col gap-4 p-8">
        <h1 className="text-xl font-semibold">Sign in</h1>

        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            name="email"
            type="email"
            required
            className="rounded border px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="rounded border px-3 py-2"
          />
        </label>

        <Suspense fallback={null}>
          <FormMessage searchParams={searchParams} />
        </Suspense>

        <button
          formAction={login}
          className="rounded bg-foreground px-3 py-2 text-background"
        >
          Log in
        </button>
        <button formAction={signup} className="rounded border px-3 py-2">
          Sign up
        </button>
      </form>
    </div>
  );
}
