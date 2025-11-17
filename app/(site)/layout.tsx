import "../globals.css";
import Link from "next/link";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* NAVBAR */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Xpertize Tech AI Solutions
          </Link>

          <div className="flex gap-6">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/jobseekers">Job Seekers</Link>
            <Link href="/clients">Clients</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm">
            © {new Date().getFullYear()} Xpertize Tech AI Solutions LLC. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
