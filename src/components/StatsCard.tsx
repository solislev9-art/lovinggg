import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  trend?: string;
}

export const StatsCard = ({ title, value, subtitle, icon: Icon, trend }: StatsCardProps) => {
  return (
    <Card className="relative overflow-hidden border-primary/30 bg-card hover:border-primary transition-all group">
      <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            {title}
          </span>
          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="text-3xl font-bold font-mono text-primary" style={{ textShadow: 'var(--text-glow)' }}>
            {value}
          </div>
          <div className="text-xs text-muted-foreground font-mono">
            {subtitle}
          </div>
          {trend && (
            <div className="text-xs text-accent font-mono pt-1">
              {trend}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
