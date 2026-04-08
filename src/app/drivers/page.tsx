"use client";
import { drivers } from "@/lib/data";
import { MapPin, Phone, Truck } from "lucide-react";

const statusStyles: Record<string, { bg: string; dot: string; label: string }> = {
  "en-route": { bg: "bg-blue-500/20 text-blue-400", dot: "bg-blue-400", label: "En Route" },
  active: { bg: "bg-green-500/20 text-green-400", dot: "bg-green-400", label: "Available" },
  "off-duty": { bg: "bg-zinc-500/20 text-zinc-400", dot: "bg-zinc-400", label: "Off Duty" },
};

export default function DriversPage() {
  const active = drivers.filter((d) => d.status !== "off-duty").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Drivers</h1>
        <p className="text-[var(--muted)] mt-1">
          {active} active · {drivers.length - active} off duty
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {drivers.map((d) => {
          const s = statusStyles[d.status];
          return (
            <div
              key={d.id}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6 hover:border-[var(--accent-purple)]/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent-purple)]/20 flex items-center justify-center text-lg font-bold text-[var(--accent-purple)]">
                    {d.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h3 className="font-semibold">{d.name}</h3>
                    <p className="text-sm text-[var(--muted)]">{d.id}</p>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 ${s.bg}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  {s.label}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-[var(--muted)]">
                  <Phone size={14} />
                  {d.phone}
                </div>
                <div className="flex items-center gap-2 text-[var(--muted)]">
                  <Truck size={14} />
                  {d.van}
                </div>
                {d.currentRoute && (
                  <div className="flex items-center gap-2 text-blue-400">
                    <MapPin size={14} />
                    {d.currentRoute}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--card-border)] flex justify-between text-sm">
                <div>
                  <p className="text-[var(--muted)]">Today</p>
                  <p className="font-semibold">{d.deliveriesToday} deliveries</p>
                </div>
                <div className="text-right">
                  <p className="text-[var(--muted)]">All Time</p>
                  <p className="font-semibold">{d.deliveriesTotal} deliveries</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
