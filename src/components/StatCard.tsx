import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color: "purple" | "green" | "blue" | "amber" | "red";
  trend?: { value: string; up: boolean };
}

const colorMap = {
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
  amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  red: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20" },
};

export default function StatCard({ title, value, subtitle, icon: Icon, color, trend }: StatCardProps) {
  const c = colorMap[color];
  return (
    <div className={cn("rounded-xl border p-6 bg-[var(--card)]", c.border)}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-[var(--muted)]">{title}</p>
        <div className={cn("p-2 rounded-lg", c.bg)}>
          <Icon size={18} className={c.text} />
        </div>
      </div>
      <p className="text-3xl font-bold">{value}</p>
      {subtitle && <p className="text-sm text-[var(--muted)] mt-1">{subtitle}</p>}
      {trend && (
        <p className={cn("text-sm mt-2", trend.up ? "text-green-400" : "text-red-400")}>
          {trend.up ? "↑" : "↓"} {trend.value}
        </p>
      )}
    </div>
  );
}
