import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <svg viewBox="0 0 100 100" className="h-48 w-48" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" />
        <path d="M50 50 L28 36 M50 50 L72 36" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="3" fill="currentColor" />
      </svg>
      <h1 className="font-display text-7xl">404</h1>
      <p>This page does not exist. Check the address or go back to the collection.</p>
      <Link href="/" className="tb tb-curtain">Back to home</Link>
    </main>
  );
}