"use client";
import { inventory } from "@/lib/data";
import { Search, AlertTriangle, CheckCircle } from "lucide-react";
import { useState } from "react";

const categoryColors: Record<string, string> = {
  Flower: "bg-green-500/20 text-green-400",
  "Pre-rolls": "bg-purple-500/20 text-purple-400",
  Concentrate: "bg-amber-500/20 text-amber-400",
  Edibles: "bg-pink-500/20 text-pink-400",
  Tincture: "bg-blue-500/20 text-blue-400",
  Vape: "bg-cyan-500/20 text-cyan-400",
};

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const compliant = inventory.filter((i) => i.metrcCompliant).length;

  const filtered = inventory.filter(
    (i) =>
      i.product.toLowerCase().includes(search.toLowerCase()) ||
      i.cultivator.toLowerCase().includes(search.toLowerCase()) ||
      i.metrcTag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="text-[var(--muted)] mt-1">{inventory.length} products tracked</p>
      </div>

      {/* METRC Compliance Banner */}
      <div
        className={`rounded-xl p-4 flex items-center gap-3 ${
          compliant === inventory.length
            ? "bg-green-500/10 border border-green-500/20"
            : "bg-amber-500/10 border border-amber-500/20"
        }`}
      >
        {compliant === inventory.length ? (
          <>
            <CheckCircle className="text-green-400" size={20} />
            <div>
              <p className="font-medium text-green-400">METRC Compliant</p>
              <p className="text-sm text-[var(--muted)]">All {inventory.length} items are up to date</p>
            </div>
          </>
        ) : (
          <>
            <AlertTriangle className="text-amber-400" size={20} />
            <div>
              <p className="font-medium text-amber-400">METRC Action Required</p>
              <p className="text-sm text-[var(--muted)]">
                {inventory.length - compliant} of {inventory.length} items need attention —{" "}
                {inventory.filter((i) => !i.metrcCompliant).map((i) => i.product).join(", ")}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
        <input
          type="text"
          placeholder="Search products, cultivators, METRC tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-[var(--card)] border border-[var(--card-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--accent-purple)]"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--card-border)]">
              <th className="text-left p-4 text-[var(--muted)] font-medium">Product</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Cultivator</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Category</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Quantity</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">METRC Tag</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Status</th>
              <th className="text-left p-4 text-[var(--muted)] font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                className={`border-b border-[var(--card-border)] last:border-0 hover:bg-white/[0.02] transition-colors ${
                  !item.metrcCompliant ? "bg-red-500/[0.03]" : ""
                }`}
              >
                <td className="p-4 font-medium">{item.product}</td>
                <td className="p-4">{item.cultivator}</td>
                <td className="p-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full ${categoryColors[item.category] || "bg-zinc-500/20 text-zinc-400"}`}>
                    {item.category}
                  </span>
                </td>
                <td className="p-4">
                  <span className={item.quantity < 15 ? "text-amber-400 font-medium" : ""}>
                    {item.quantity} {item.unit}
                  </span>
                  {item.quantity < 15 && <span className="text-xs text-amber-400 ml-1">Low</span>}
                </td>
                <td className="p-4 font-mono text-xs text-[var(--muted)]">{item.metrcTag}</td>
                <td className="p-4">
                  {item.metrcCompliant ? (
                    <span className="flex items-center gap-1 text-green-400 text-xs">
                      <CheckCircle size={14} /> Compliant
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-400 text-xs">
                      <AlertTriangle size={14} /> Review
                    </span>
                  )}
                </td>
                <td className="p-4 text-[var(--muted)]">{item.lastUpdated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
