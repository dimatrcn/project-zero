export default function HomePage() {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Project Zero</h1>
        <p className="text-muted-foreground">
          From beginner to indie hacker — building in public.
        </p>
        <div className="space-y-4">
          <p>
            Welcome to Project Zero! This is where I'm learning full-stack development
            and building micro-SaaS products in public.
          </p>
          <p>
            Tech stack: Next.js, TypeScript, Tailwind CSS, Supabase, Stripe
          </p>
        </div>
      </main>
    );
  }