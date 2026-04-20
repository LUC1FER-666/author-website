export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedBooks />
      <QuoteSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">
        New Release — 2025
      </p>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl leading-tight">
        Stories that stay with you{" "}
        <span className="text-indigo-400">forever.</span>
      </h1>
      <p className="mt-6 text-white/60 text-lg max-w-xl leading-relaxed">
        Award-winning fiction exploring the human condition — love, loss, memory,
        and what it means to be alive.
      </p>
      <div className="mt-10 flex items-center gap-4">
        <a href="/books" className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
          Browse Books
        </a>
        <a href="/about" className="border border-white/20 text-white/70 px-8 py-3 rounded-lg font-medium transition-colors">
          About the Author
        </a>
      </div>
    </section>
  );
}

const books = [
  {
    title: "The Hollow Hours",
    genre: "Literary Fiction",
    year: "2025",
    description: "A haunting tale of memory and identity set across three generations.",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    title: "Salt & Silence",
    genre: "Contemporary",
    year: "2023",
    description: "Two strangers. One coastal town. A summer that changes everything.",
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    title: "After the Map",
    genre: "Literary Fiction",
    year: "2021",
    description: "A journey across borders, both physical and emotional.",
    color: "from-rose-500/20 to-orange-500/20",
  },
];

function FeaturedBooks() {
  return (
    <section className="px-10 py-20 max-w-7xl mx-auto w-full">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-2">
            Bibliography
          </p>
          <h2 className="text-3xl font-bold">Featured Books</h2>
        </div>
        <a href="/books" className="text-sm text-white/50 hover:text-white transition-colors">
          View all →
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div key={book.title} className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors group cursor-pointer">
            <div className={`w-full h-48 rounded-lg bg-gradient-to-br ${book.color} mb-6 flex items-center justify-center`}>
              <span className="text-4xl">📖</span>
            </div>
            <p className="text-xs text-white/40 uppercase tracking-widest mb-1">
              {book.genre} · {book.year}
            </p>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-400 transition-colors">
              {book.title}
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              {book.description}
            </p>
            <a href="/books" className="inline-block mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section className="px-6 py-20 border-t border-white/10">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-2xl md:text-3xl font-light text-white/80 leading-relaxed italic">
          "Writing is the only way I know how to make sense of the world — one sentence at a time."
        </p>
        <p className="mt-6 text-white/40 text-sm">— Author Name</p>
        <a href="/about" className="inline-block mt-8 border border-white/20 text-white/60 px-6 py-2 rounded-lg text-sm transition-colors">
          Read my story
        </a>
      </div>
    </section>
  );
}