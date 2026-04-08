"use client";
import { deliveries } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Search } from "lucide-react";
import { useState } from "react";

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/20 text-amber-400",
  "in-transit": "bg-blue-500/20 text-blue-400",
  delivered: "bg-green-500/20 text-green-400",
  cancelled: "bg-red-500/20 text-red-400",
};

export default function DeliveriesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = deliveries.filter((d) => {
    const matchesSearch =
      d.cultivator.toLowerCase().includes(search.toLowerCase()) ||
      d.dispensary.toLowerCase().includes(search.toLowerCase()) ||
      d.driver.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Deliveries</h1>
        <p className="text-[var(--muted)] mt-1">{deliveries.length} total deliveries</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="text"
            placeholder="Search deliveries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--card)] border border-[var(--card-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent-purple)]"
          />
        </div>
        <div className="flex gap-2">
          {["all", "pending", "in-transit", "delivered"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${
                statusFilter === s
                  ? "bg-[var(--accent-purple)] text-white"
                  : "bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--card-border)]">
              <th className="text-left p-4 text-[var(--muted)] font-medium">ID</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Date</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Cultivator</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Dispensary</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Driver</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Items</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Revenue</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => (
              <tr key={d.id} className="border-b border-[var(--card-border)] last:border-0 hover:bg-white/[0.02] transition-colors">
                <td className="p-4 font-mono text-[var(--accent-purple)]">{d.id}</td>
                <td className="p-4">{d.date}</td>
                <td className="p-4">{d.cultivator}</td>
                <td className="p-4">{d.dispensary}</td>
                <td className="p-4">{d.driver}</td>
                <td className="p-4">{d.items} ({d.weight})</td>
                <td className="p-4 font-medium">{formatCurrency(d.revenue)}</td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full ${statusColors[d.status]}`}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-[var(--muted)]">No deliveries found</div>
        )}
      </div>
    </div>
  );
}
