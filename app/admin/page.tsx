"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated" && session.user.role !== "ADMIN") router.push("/");
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-white/40">Loading...</p>
      </div>
    );
  }

  if (!session || session.user.role !== "ADMIN") return null;

  return (
    <div className="w-full px-10 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-amber-400 text-sm font-medium tracking-widest uppercase mb-2">
            Admin
          </p>
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-white/40">Manage your website content and orders.</p>
        </div>
        <StatsRow />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          <RecentOrders />
          <RecentUsers />
        </div>
        <div className="mt-8">
          <ProductsTable />
        </div>
      </div>
    </div>
  );
}

const stats = [
  { label: "Total Revenue", value: "$3,842", change: "+12% this month", color: "text-green-400" },
  { label: "Total Orders", value: "124", change: "+8 this week", color: "text-indigo-400" },
  { label: "Total Users", value: "89", change: "+5 this week", color: "text-blue-400" },
  { label: "Books Listed", value: "6", change: "2 digital", color: "text-amber-400" },
];

function StatsRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="border border-white/10 rounded-xl p-5">
          <p className="text-sm text-white/40 mb-1">{stat.label}</p>
          <p className={`text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</p>
          <p className="text-xs text-white/30">{stat.change}</p>
        </div>
      ))}
    </div>
  );
}

const orders = [
  { id: "#1042", user: "aryan@example.com", book: "The Hollow Hours", amount: "$14.99", status: "PAID" },
  { id: "#1041", user: "jane@example.com", book: "Salt & Silence", amount: "$12.99", status: "SHIPPED" },
  { id: "#1040", user: "mike@example.com", book: "After the Map", amount: "$11.99", status: "DELIVERED" },
  { id: "#1039", user: "sara@example.com", book: "The Blue Frequency", amount: "$9.99", status: "PENDING" },
];

const statusColors: Record<string, string> = {
  PAID: "bg-green-500/20 text-green-400",
  SHIPPED: "bg-blue-500/20 text-blue-400",
  DELIVERED: "bg-indigo-500/20 text-indigo-400",
  PENDING: "bg-amber-500/20 text-amber-400",
};

function RecentOrders() {
  return (
    <div className="border border-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-5">Recent Orders</h2>
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
            <div>
              <p className="text-sm font-medium">{order.book}</p>
              <p className="text-xs text-white/30 mt-0.5">{order.user} · {order.id}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{order.amount}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[order.status]}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const users = [
  { name: "Aryan Bhatt", email: "aryan@example.com", joined: "Today", orders: 3, role: "USER" },
  { name: "Jane Smith", email: "jane@example.com", joined: "Yesterday", orders: 1, role: "USER" },
  { name: "Mike Johnson", email: "mike@example.com", joined: "3 days ago", orders: 2, role: "USER" },
  { name: "Sara Wilson", email: "sara@example.com", joined: "1 week ago", orders: 1, role: "USER" },
];

function RecentUsers() {
  return (
    <div className="border border-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-5">Recent Users</h2>
      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.email} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-medium text-indigo-400">
                {user.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-white/30">{user.email}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/40">{user.orders} orders</p>
              <p className="text-xs text-white/30">{user.joined}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const products = [
  { id: 1, title: "The Hollow Hours", type: "Both", price: "$14.99", stock: 42, genre: "Literary Fiction" },
  { id: 2, title: "Salt & Silence", type: "Both", price: "$12.99", stock: 28, genre: "Contemporary" },
  { id: 3, title: "After the Map", type: "Physical", price: "$11.99", stock: 15, genre: "Literary Fiction" },
  { id: 4, title: "The Blue Frequency", type: "Digital", price: "$9.99", stock: 999, genre: "Sci-Fi" },
  { id: 5, title: "Before the Rain", type: "Both", price: "$10.99", stock: 33, genre: "Contemporary" },
  { id: 6, title: "Hollow Ground", type: "Digital", price: "$9.99", stock: 999, genre: "Literary Fiction" },
];

function ProductsTable() {
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="border border-white/10 rounded-xl p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold">Products</h2>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-sm transition-colors">
            + Add Book
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-white/40 text-left">
              <th className="pb-3 font-medium">Title</th>
              <th className="pb-3 font-medium">Genre</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Price</th>
              <th className="pb-3 font-medium">Stock</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((product) => (
              <tr key={product.id} className="hover:bg-white/2 transition-colors">
                <td className="py-3 font-medium">{product.title}</td>
                <td className="py-3 text-white/50">{product.genre}</td>
                <td className="py-3">
                  <span className="text-xs border border-white/10 text-white/40 px-2 py-0.5 rounded-full">
                    {product.type}
                  </span>
                </td>
                <td className="py-3 text-indigo-400 font-medium">{product.price}</td>
                <td className="py-3 text-white/50">{product.stock === 999 ? "∞" : product.stock}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <button className="text-xs text-white/40 hover:text-white transition-colors">Edit</button>
                    <button className="text-xs text-white/40 hover:text-red-400 transition-colors">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}