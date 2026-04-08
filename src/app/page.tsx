"use client";
import { Truck, DollarSign, Users, Package, TrendingUp, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "@/components/StatCard";
import { getStats, deliveries, revenueData } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/20 text-amber-400",
  "in-transit": "bg-blue-500/20 text-blue-400",
  delivered: "bg-green-500/20 text-green-400",
  cancelled: "bg-red-500/20 text-red-400",
};

export default function Dashboard() {
  const stats = getStats();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--muted)] mt-1">Welcome back, Alex</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Deliveries"
          value={stats.todayDeliveries}
          subtitle={`${stats.pendingOrders} pending`}
          icon={Truck}
          color="purple"
          trend={{ value: "12% vs yesterday", up: true }}
        />
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.todayRevenue)}
          subtitle={`Avg ${formatCurrency(stats.avgOrderValue)}/order`}
          icon={DollarSign}
          color="green"
          trend={{ value: "8% vs yesterday", up: true }}
        />
        <StatCard
          title="Active Drivers"
          value={stats.activeDrivers}
          subtitle="1 en-route, 2 available"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="METRC Compliance"
          value={`${stats.metrcCompliance}%`}
          subtitle={stats.metrcCompliance < 100 ? "Action needed" : "All clear"}
          icon={stats.metrcCompliance < 100 ? AlertTriangle : Package}
          color={stats.metrcCompliance < 100 ? "amber" : "green"}
        />
      </div>

      {/* Chart + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold">Revenue Trend</h2>
              <p className="text-sm text-[var(--muted)]">Last 30 days</p>
            </div>
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <TrendingUp size={16} />
              +18% this month
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ backgroundColor: "#12121a", border: "1px solid #1e1e2e", borderRadius: "8px", color: "#e5e5f0" }}
                formatter={(value) => [formatCurrency(Number(value)), "Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Deliveries */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <h2 className="font-semibold mb-4">Recent Deliveries</h2>
          <div className="space-y-3">
            {deliveries.slice(0, 6).map((d) => (
              <div key={d.id} className="flex items-center justify-between py-2 border-b border-[var(--card-border)] last:border-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{d.dispensary}</p>
                  <p className="text-xs text-[var(--muted)]">{d.driver}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${statusColors[d.status]}`}>
                  {d.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
