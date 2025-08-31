// ... existing code ...
import Link from "next/link";
// Remove the Button import

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold">Project Zero</Link>
        <nav className="flex items-center gap-3">
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
            About
          </Link>
          <Link href="/" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}