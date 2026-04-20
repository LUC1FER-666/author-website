"use client";
import { useSession, signOut } from "next-auth/react";

export default function NavbarClient() {
  const { data: session } = useSession();

  return (
    <nav className="w-full border-b border-white/10 px-10 py-4 flex items-center justify-between sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-sm z-50">
      <a href="/" className="text-xl font-bold tracking-tight">
        Author<span className="text-indigo-400">.</span>
      </a>
      <div className="flex items-center gap-6 text-sm text-white/70">
        <a href="/about" className="hover:text-white transition-colors">About</a>
        <a href="/books" className="hover:text-white transition-colors">Books</a>
        <a href="/press" className="hover:text-white transition-colors">Press</a>

        {session ? (
          <>
            <a href="/library" className="hover:text-white transition-colors">
              My Library
            </a>
            {session.user.role === "ADMIN" && (
              <a href="/admin" className="hover:text-white transition-colors text-amber-400">
                Admin
              </a>
            )}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="hover:text-white transition-colors"
            >
              Sign out
            </button>
            <span className="text-white/30 text-xs border border-white/10 px-3 py-1 rounded-full">
              {session.user.name || session.user.email}
            </span>
          </>
        ) : (
          <a href="/login" className="hover:text-white transition-colors">Login</a>
        )}

        <a href="/books" className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition-colors">
          Shop
        </a>
      </div>
    </nav>
  );
}