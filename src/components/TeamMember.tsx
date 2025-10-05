import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TeamMemberProps {
  name: string;
  role: string;
  avatar: string;
  projects: number;
  status: "online" | "offline";
  level: number;
}

export const TeamMember = ({ name, role, avatar, projects, status, level }: TeamMemberProps) => {
  return (
    <Card className="group relative overflow-hidden border-primary/30 bg-card hover:border-primary transition-all">
      <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-colors">
              <img src={avatar} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
              status === "online" ? "bg-accent" : "bg-muted"
            } ${status === "online" ? "animate-glow-pulse" : ""}`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-mono font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate">
              {name}
            </h4>
            <p className="text-xs font-mono text-muted-foreground uppercase">{role}</p>
          </div>

          <Badge variant="outline" className="border-primary/30 text-primary text-[10px] font-mono">
            <Award className="h-2.5 w-2.5 mr-1" />
            LV{level}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-xs font-mono text-muted-foreground">
            {projects} Projects
          </span>
          <Button size="sm" variant="ghost" className="h-6 px-2 text-xs font-mono hover:text-primary hover:bg-primary/10">
            <MessageCircle className="h-3 w-3 mr-1" />
            MSG
          </Button>
        </div>
      </div>
    </Card>
  );
};
