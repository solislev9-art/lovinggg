import { Search, Terminal, User, Menu, Shield, Zap, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between font-mono">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <Terminal className="h-7 w-7 text-primary animate-glow-pulse" />
            <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
          </div>
          <div>
            <span className="text-xl font-bold text-primary tracking-wider" style={{ textShadow: 'var(--text-glow)' }}>
              NEXUS<span className="text-accent">SCAN</span>
            </span>
            <div className="text-[8px] text-muted-foreground uppercase tracking-widest">
              Elite Scanlations
            </div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/projects" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <Zap className="h-3 w-3" />
            PROJECTS
          </Link>
          <Link to="/releases" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <Activity className="h-3 w-3" />
            RELEASES
          </Link>
          <Link to="/team" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <Shield className="h-3 w-3" />
            TEAM
          </Link>
          <Link to="/join" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            JOIN US
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-3 h-4 w-4 text-primary" />
            <Input 
              placeholder="SEARCH..." 
              className="pl-10 w-64 bg-secondary border-primary/30 font-mono text-xs uppercase tracking-wider focus:border-primary focus:shadow-glow"
            />
          </div>
          <Badge variant="outline" className="hidden lg:flex border-primary/50 text-primary text-xs">
            <div className="w-2 h-2 rounded-full bg-accent mr-2 animate-glow-pulse" />
            ONLINE
          </Badge>
          <Button size="icon" variant="ghost" className="hover:text-primary hover:bg-primary/10">
            <User className="h-5 w-5" />
          </Button>
          <Button size="icon" variant="ghost" className="md:hidden hover:text-primary">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
