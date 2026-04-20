"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const allBooks = [
  {
    id: 1,
    title: "The Hollow Hours",
    genre: "Literary Fiction",
    year: "2025",
    price: 14.99,
    type: "Both",
    description: "A haunting tale of memory and identity set across three generations of one family.",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    id: 2,
    title: "Salt & Silence",
    genre: "Contemporary",
    year: "2023",
    price: 12.99,
    type: "Both",
    description: "Two strangers. One coastal town. A summer that changes everything.",
    color: "from-teal-500/20 to-cyan-500/20",
  },
  {
    id: 3,
    title: "After the Map",
    genre: "Literary Fiction",
    year: "2021",
    price: 11.99,
    type: "Physical",
    description: "A journey across borders, both physical and emotional.",
    color: "from-rose-500/20 to-orange-500/20",
  },
  {
    id: 4,
    title: "The Blue Frequency",
    genre: "Sci-Fi",
    year: "2020",
    price: 9.99,
    type: "Digital",
    description: "In a world where memories can be traded, one woman holds the last original thought.",
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: 5,
    title: "Before the Rain",
    genre: "Contemporary",
    year: "2019",
    price: 10.99,
    type: "Both",
    description: "A family reunion unravels thirty years of carefully kept secrets.",
    color: "from-green-500/20 to-teal-500/20",
  },
  {
    id: 6,
    title: "Hollow Ground",
    genre: "Literary Fiction",
    year: "2018",
    price: 9.99,
    type: "Digital",
    description: "The debut novel. A quiet story about land, belonging, and what we inherit.",
    color: "from-amber-500/20 to-orange-500/20",
  },
];

const genres = ["All", "Literary Fiction", "Contemporary", "Sci-Fi"];
const types = ["All", "Physical", "Digital"];

export default function BooksPage() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const { items, removeItem, clearCart, total, count } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [checkingOut, setCheckingOut] = useState(false);

  const filtered = allBooks.filter((book) => {
    const genreMatch = activeGenre === "All" || book.genre === activeGenre;
    const typeMatch = activeType === "All" || book.type === activeType || book.type === "Both";
    return genreMatch && typeMatch;
  });

  async function handleCheckout() {
    if (!session) {
      router.push("/login");
      return;
    }
    setCheckingOut(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json();
    setCheckingOut(false);
    if (data.url) {
      window.location.href = data.url;
    }
  }

  return (
    <div className="w-full px-10 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-2">Shop</p>
            <h1 className="text-4xl font-bold">All Books</h1>
          </div>
          <button onClick={() => setCartOpen(true)} className="relative border border-white/10 hover:border-white/20 px-4 py-2 rounded-lg text-sm transition-colors">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-6 mb-10">
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/40 mr-1">Genre:</span>
            {genres.map((g) => (
              <button key={g} onClick={() => setActiveGenre(g)} className={`px-3 py-1 rounded-full text-sm transition-colors ${activeGenre === g ? "bg-indigo-500 text-white" : "border border-white/10 text-white/50 hover:text-white"}`}>
                {g}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/40 mr-1">Format:</span>
            {types.map((t) => (
              <button key={t} onClick={() => setActiveType(t)} className={`px-3 py-1 rounded-full text-sm transition-colors ${activeType === t ? "bg-indigo-500 text-white" : "border border-white/10 text-white/50 hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-white/40 text-center py-20">No books match this filter.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-[#111] border-l border-white/10 flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <h2 className="text-lg font-semibold">Your Cart ({count})</h2>
              <button onClick={() => setCartOpen(false)} className="text-white/40 hover:text-white transition-colors">✕</button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-white/30">
                Your cart is empty
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between border border-white/10 rounded-xl p-4">
                      <div>
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-white/40 text-xs mt-0.5">{item.type} · Qty: {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-indigo-400 font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                        <button onClick={() => removeItem(item.id)} className="text-white/30 hover:text-red-400 transition-colors text-xs">✕</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-6 py-5 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Total</span>
                    <span className="text-xl font-bold">${total.toFixed(2)}</span>
                  </div>
                  <button onClick={handleCheckout} disabled={checkingOut} className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white py-3 rounded-lg font-medium transition-colors">
                    {checkingOut ? "Redirecting..." : "Checkout with Stripe"}
                  </button>
                  <button onClick={clearCart} className="w-full border border-white/10 text-white/40 hover:text-white py-2 rounded-lg text-sm transition-colors">
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function BookCard({ book }: { book: typeof allBooks[0] }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors flex flex-col">
      <div className={`w-full h-44 rounded-lg bg-gradient-to-br ${book.color} mb-5 flex items-center justify-center`}>
        <span className="text-4xl">📖</span>
      </div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs text-white/40 uppercase tracking-widest">{book.genre} · {book.year}</p>
        <span className="text-xs border border-white/10 text-white/40 px-2 py-0.5 rounded-full">{book.type}</span>
      </div>
      <h3 className="text-lg font-semibold mt-1 mb-2">{book.title}</h3>
      <p className="text-sm text-white/50 leading-relaxed flex-1">{book.description}</p>
      <div className="flex items-center justify-between mt-6">
        <p className="text-xl font-bold text-indigo-400">${book.price}</p>
        <button onClick={handleAdd} className={`px-4 py-2 rounded-lg text-sm transition-colors ${added ? "bg-green-500 text-white" : "bg-indigo-500 hover:bg-indigo-600 text-white"}`}>
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}