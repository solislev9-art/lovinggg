import { Card } from "@/components/ui/card";
import { CheckCircle, Upload, Users, Settings } from "lucide-react";

const activities = [
  { time: "2 min ago", message: "Chapter 45 uploaded", icon: Upload, color: "text-accent" },
  { time: "15 min ago", message: "Quality check completed", icon: CheckCircle, color: "text-primary" },
  { time: "1 hour ago", message: "New translator joined", icon: Users, color: "text-primary" },
  { time: "2 hours ago", message: "System maintenance", icon: Settings, color: "text-muted-foreground" },
  { time: "3 hours ago", message: "Chapter 44 released", icon: CheckCircle, color: "text-accent" },
];

export const ActivityLog = () => {
  return (
    <Card className="border-primary/30 bg-card p-6">
      <h3 className="text-sm font-mono font-bold text-primary mb-4 uppercase tracking-wider">
        Activity Log
      </h3>
      <div className="space-y-3">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-center gap-3 group">
            <activity.icon className={`h-4 w-4 ${activity.color} shrink-0`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono text-foreground truncate group-hover:text-primary transition-colors">
                {activity.message}
              </p>
              <p className="text-[10px] font-mono text-muted-foreground">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
