"use client";
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { DollarSign, TrendingUp, ShoppingCart, Target } from "lucide-react";
import StatCard from "@/components/StatCard";
import { revenueData, weeklyRevenue, topDispensaries, getStats } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const COLORS = ["#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe", "#ede9fe"];

export default function RevenuePage() {
  const stats = getStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Revenue</h1>
        <p className="text-[var(--muted)] mt-1">Financial overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value={formatCurrency(stats.totalRevenue)} icon={DollarSign} color="green" trend={{ value: "18% vs last month", up: true }} />
        <StatCard title="Total Deliveries" value={stats.totalDeliveries} icon={ShoppingCart} color="purple" />
        <StatCard title="Avg Order Value" value={formatCurrency(stats.avgOrderValue)} icon={Target} color="blue" trend={{ value: "5% vs last month", up: true }} />
        <StatCard title="Monthly Projection" value={formatCurrency(251200)} icon={TrendingUp} color="amber" subtitle="Based on current pace" />
      </div>

      {/* Daily Revenue Chart */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
        <h2 className="font-semibold mb-1">Daily Revenue</h2>
        <p className="text-sm text-[var(--muted)] mb-6">Revenue and delivery volume over time</p>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip contentStyle={{ backgroundColor: "#12121a", border: "1px solid #1e1e2e", borderRadius: "8px", color: "#e5e5f0" }} formatter={(value) => [formatCurrency(Number(value)), "Revenue"]} />
            <Area type="monotone" dataKey="revenue" stroke="#22c55e" fill="url(#colorRev)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Revenue */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <h2 className="font-semibold mb-1">Weekly Revenue</h2>
          <p className="text-sm text-[var(--muted)] mb-6">Last 5 weeks</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyRevenue}>
              <XAxis dataKey="week" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: "#12121a", border: "1px solid #1e1e2e", borderRadius: "8px", color: "#e5e5f0" }} formatter={(value) => [formatCurrency(Number(value)), "Revenue"]} />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                {weeklyRevenue.map((_, i) => (
                  <Cell key={i} fill={i === weeklyRevenue.length - 1 ? "#8b5cf6" : "#3f3f5a"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Dispensaries */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <h2 className="font-semibold mb-1">Top Dispensaries</h2>
          <p className="text-sm text-[var(--muted)] mb-6">By revenue this month</p>
          <div className="space-y-4">
            {topDispensaries.map((d, i) => (
              <div key={d.name} className="flex items-center gap-4">
                <span className="text-sm font-mono text-[var(--muted)] w-6">{i + 1}.</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium truncate">{d.name}</p>
                    <p className="text-sm font-semibold ml-2">{formatCurrency(d.revenue)}</p>
                  </div>
                  <div className="w-full bg-[var(--background)] rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(d.revenue / topDispensaries[0].revenue) * 100}%`,
                        backgroundColor: COLORS[i],
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--muted)] mt-1">{d.deliveries} deliveries</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
