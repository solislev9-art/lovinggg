import { Navigation } from "@/components/Navigation";
import { ScanLines } from "@/components/ScanLines";
import { TeamMember } from "@/components/TeamMember";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Zap, Target } from "lucide-react";

const team = [
  { name: "CyberScribe", role: "Lead Translator", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cyber", projects: 12, status: "online" as const, level: 25 },
  { name: "PixelNinja", role: "Head Cleaner", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel", projects: 8, status: "online" as const, level: 18 },
  { name: "DataWeaver", role: "Senior Typesetter", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=data", projects: 15, status: "offline" as const, level: 30 },
  { name: "GhostQC", role: "Quality Director", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ghost", projects: 20, status: "online" as const, level: 35 },
  { name: "NeonDreamer", role: "Translator", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=neon", projects: 7, status: "online" as const, level: 15 },
  { name: "ByteKnight", role: "Cleaner", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=byte", projects: 5, status: "offline" as const, level: 12 },
  { name: "CodeSamurai", role: "Typesetter", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=code", projects: 9, status: "online" as const, level: 20 },
  { name: "QuantumEditor", role: "Editor", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=quantum", projects: 11, status: "online" as const, level: 22 },
];

const Team = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScanLines />
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-primary" style={{ textShadow: 'var(--text-glow)' }}>
              TEAM
            </span>
            <span className="text-accent"> MEMBERS</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            Meet the elite crew behind NexusScan
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-in">
          <Card className="border-primary/30 bg-card p-6 text-center">
            <Users className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold font-mono text-primary mb-1">28</div>
            <div className="text-xs font-mono text-muted-foreground uppercase">Active Members</div>
          </Card>
          <Card className="border-primary/30 bg-card p-6 text-center">
            <Award className="h-8 w-8 text-accent mx-auto mb-3" />
            <div className="text-3xl font-bold font-mono text-accent mb-1">847</div>
            <div className="text-xs font-mono text-muted-foreground uppercase">Total Projects</div>
          </Card>
          <Card className="border-primary/30 bg-card p-6 text-center">
            <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold font-mono text-primary mb-1">15K</div>
            <div className="text-xs font-mono text-muted-foreground uppercase">Chapters Done</div>
          </Card>
          <Card className="border-primary/30 bg-card p-6 text-center">
            <Target className="h-8 w-8 text-accent mx-auto mb-3" />
            <div className="text-3xl font-bold font-mono text-accent mb-1">99%</div>
            <div className="text-xs font-mono text-muted-foreground uppercase">Success Rate</div>
          </Card>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
          {team.map((member, i) => (
            <TeamMember key={i} {...member} />
          ))}
        </div>

        {/* Recruitment CTA */}
        <Card className="border-primary/30 bg-card p-8 mt-12 text-center animate-fade-in">
          <h2 className="text-2xl font-bold font-mono text-primary mb-4">
            RECRUITMENT OPEN
          </h2>
          <p className="text-muted-foreground font-mono text-sm mb-6 max-w-2xl mx-auto">
            We're actively looking for skilled translators, cleaners, typesetters, and quality checkers.
            Join our elite team and contribute to premium scanlations.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {["Translator", "Cleaner", "Typesetter", "Editor", "QC", "Proofreader"].map((role) => (
              <Badge key={role} variant="outline" className="border-primary/30 text-primary font-mono">
                {role}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Team;
