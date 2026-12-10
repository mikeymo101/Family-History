export const metadata = { title: "Family password" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; locked?: string }>;
}) {
  const { next, error, locked } = await searchParams;
  return (
    <div className="mx-auto mt-10 max-w-sm">
      <h1 className="text-2xl font-bold">Family only</h1>
      <p className="mt-1 font-sans text-sm text-muted">Enter the family password. You only need to do this once on each phone or computer.</p>
      <form action="/api/login" method="post" className="mt-4 space-y-3">
        <input type="hidden" name="next" value={next ?? "/"} />
        <input
          name="password"
          type="password"
          autoFocus
          autoComplete="current-password"
          className="w-full rounded-lg border border-rule bg-card px-4 py-3 font-sans text-base outline-none focus:border-accent"
          placeholder="Password"
        />
        {locked && <p className="font-sans text-sm text-muted">The site is locked until its password is set up.</p>}
        {error && <p className="font-sans text-sm text-red-700 dark:text-red-400">That password didn&apos;t work. Try again.</p>}
        <button className="w-full rounded-lg bg-accent px-4 py-3 font-sans font-semibold text-bg">Open the family site</button>
      </form>
    </div>
  );
}
