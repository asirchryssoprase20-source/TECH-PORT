import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-cream px-6 text-center"><div><h1 className="font-display text-5xl text-burgundy">Page not found</h1><p className="mt-3">That page does not exist.</p><Link href="/" className="mt-6 inline-block bg-burgundy px-6 py-3 text-cream">Back to home</Link></div></main>;
}
