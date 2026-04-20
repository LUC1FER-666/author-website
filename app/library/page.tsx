"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const purchasedBooks = [
  {
    id: 1,
    title: "The Hollow Hours",
    genre: "Literary Fiction",
    year: "2025",
    color: "from-indigo-500/20 to-purple-500/20",
    pages: 342,
    description: "A haunting tale of memory and identity set across three generations.",
  },
  {
    id: 2,
    title: "Salt & Silence",
    genre: "Contemporary",
    year: "2023",
    color: "from-teal-500/20 to-cyan-500/20",
    pages: 289,
    description: "Two strangers. One coastal town. A summer that changes everything.",
  },
];

export default function LibraryPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-white/40">Loading your library...</p>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="w-full px-10 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-2">
            My Library
          </p>
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {session.user.name || "Reader"}
          </h1>
          <p className="text-white/40">Your purchased books are available below.</p>
        </div>

        {purchasedBooks.length === 0 ? (
          <EmptyLibrary />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {purchasedBooks.map((book) => (
                <LibraryBookCard key={book.id} book={book} />
              ))}
            </div>
            <RecentlyRead />
          </>
        )}
      </div>
    </div>
  );
}

function LibraryBookCard({ book }: { book: typeof purchasedBooks[0] }) {
  return (
    <div className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors flex flex-col">
      <div className={`w-full h-48 rounded-lg bg-gradient-to-br ${book.color} mb-5 flex items-center justify-center relative`}>
        <span className="text-5xl">📖</span>
        <span className="absolute top-3 right-3 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/20">
          Owned
        </span>
      </div>

      <p className="text-xs text-white/40 uppercase tracking-widest mb-1">
        {book.genre} · {book.year}
      </p>
      <h3 className="text-lg font-semibold mb-1">{book.title}</h3>
      <p className="text-sm text-white/50 leading-relaxed flex-1">{book.description}</p>
      <p className="text-xs text-white/30 mt-2">{book.pages} pages</p>

      <div className="flex gap-3 mt-5">
        <button className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium transition-colors">
          Read Online
        </button>
        <button className="flex-1 border border-white/10 hover:border-white/20 text-white/60 hover:text-white py-2 rounded-lg text-sm transition-colors">
          Download
        </button>
      </div>
    </div>
  );
}

function EmptyLibrary() {
  return (
    <div className="text-center py-20">
      <div className="text-6xl mb-6">📚</div>
      <h2 className="text-2xl font-bold mb-3">Your library is empty</h2>
      <p className="text-white/40 mb-8">Purchase books from the shop to access them here.</p>
      <a href="/books" className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg transition-colors">
        Browse Books
      </a>
    </div>
  );
}

const recentBooks = [
  { title: "The Hollow Hours", progress: 68, lastRead: "2 hours ago" },
  { title: "Salt & Silence", progress: 32, lastRead: "Yesterday" },
];

function RecentlyRead() {
  return (
    <div className="border-t border-white/10 pt-12">
      <h2 className="text-2xl font-bold mb-6">Continue Reading</h2>
      <div className="space-y-4">
        {recentBooks.map((book) => (
          <div key={book.title} className="border border-white/10 rounded-xl p-5 flex items-center gap-6 hover:border-white/20 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-xl">📖</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{book.title}</h3>
                <span className="text-xs text-white/30">{book.lastRead}</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5">
                <div
                  className="bg-indigo-500 h-1.5 rounded-full transition-all"
                  style={{ width: `${book.progress}%` }}
                />
              </div>
              <p className="text-xs text-white/30 mt-1">{book.progress}% complete</p>
            </div>
            <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm transition-colors flex-shrink-0">
              Continue
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}