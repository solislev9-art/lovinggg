import { Navigation } from "@/components/Navigation";
import { ScanLines } from "@/components/ScanLines";
import { StatsCard } from "@/components/StatsCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ActivityLog } from "@/components/ActivityLog";
import { TeamMember } from "@/components/TeamMember";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Terminal, BookOpen, Users, TrendingUp, Download, Clock, 
  Award, Zap, Activity, Shield, Code, Cpu, Database, Globe 
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "1",
    title: "Cybernetic Chronicles",
    cover: "https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400",
    status: "ONGOING",
    chapters: 45,
    readers: "2.5K",
    lastUpdate: "2h ago",
    genres: ["Action", "Sci-Fi", "Mecha"],
    progress: 85,
  },
  {
    id: "2",
    title: "Digital Phantom",
    cover: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=400",
    status: "ONGOING",
    chapters: 32,
    readers: "1.8K",
    lastUpdate: "5h ago",
    genres: ["Mystery", "Thriller"],
    progress: 92,
  },
  {
    id: "3",
    title: "Neon Samurai",
    cover: "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=400",
    status: "NEW",
    chapters: 12,
    readers: "950",
    lastUpdate: "1d ago",
    genres: ["Action", "Drama"],
    progress: 45,
  },
];

const team = [
  { name: "CyberScribe", role: "Translator", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=cyber", projects: 12, status: "online" as const, level: 25 },
  { name: "PixelNinja", role: "Cleaner", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pixel", projects: 8, status: "online" as const, level: 18 },
  { name: "DataWeaver", role: "Typesetter", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=data", projects: 15, status: "offline" as const, level: 30 },
  { name: "GhostQC", role: "Quality Check", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ghost", projects: 20, status: "online" as const, level: 35 },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <ScanLines />
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-4xl mx-auto animate-fade-in">
              <Badge className="mb-4 bg-primary/20 text-primary border-primary/30 font-mono text-xs">
                <Terminal className="h-3 w-3 mr-1" />
                SYSTEM STATUS: OPERATIONAL
              </Badge>
              
              <h1 className="text-5xl md:text-7xl font-bold font-mono mb-6">
                <span className="text-primary animate-flicker" style={{ textShadow: 'var(--text-glow)' }}>
                  NEXUS
                </span>
                <span className="text-accent" style={{ textShadow: 'var(--text-glow)' }}>
                  SCAN
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground font-mono mb-8 max-w-2xl mx-auto">
                Elite scanlation group delivering <span className="text-primary">premium translations</span> with 
                cutting-edge technology. Join the cyberpunk revolution.
              </p>
              
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Link to="/projects">
                  <Button size="lg" className="bg-primary hover:bg-primary-glow text-primary-foreground font-mono shadow-glow">
                    <BookOpen className="mr-2 h-5 w-5" />
                    BROWSE PROJECTS
                  </Button>
                </Link>
                <Link to="/join">
                  <Button size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 font-mono">
                    <Users className="mr-2 h-5 w-5" />
                    JOIN TEAM
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Dashboard */}
        <section className="py-12 border-y border-primary/30 bg-card/30 backdrop-blur">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatsCard 
                title="ACTIVE PROJECTS"
                value="12"
                subtitle="Ongoing series"
                icon={BookOpen}
                trend="↑ 3 this month"
              />
              <StatsCard 
                title="TOTAL CHAPTERS"
                value="847"
                subtitle="Translated"
                icon={Download}
                trend="↑ 45 this week"
              />
              <StatsCard 
                title="TEAM MEMBERS"
                value="28"
                subtitle="Active translators"
                icon={Users}
                trend="↑ 5 joined"
              />
              <StatsCard 
                title="READERS"
                value="15.2K"
                subtitle="Monthly unique"
                icon={TrendingUp}
                trend="↑ 12% growth"
              />
            </div>
          </div>
        </section>

        {/* Main Content Tabs */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="projects" className="space-y-8">
              <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4 md:grid-cols-8 gap-2 bg-secondary/50 p-2 h-auto">
                <TabsTrigger value="projects" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <BookOpen className="h-3 w-3 mr-1" />
                  PROJECTS
                </TabsTrigger>
                <TabsTrigger value="team" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Users className="h-3 w-3 mr-1" />
                  TEAM
                </TabsTrigger>
                <TabsTrigger value="activity" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Activity className="h-3 w-3 mr-1" />
                  ACTIVITY
                </TabsTrigger>
                <TabsTrigger value="stats" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  STATS
                </TabsTrigger>
                <TabsTrigger value="quality" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Award className="h-3 w-3 mr-1" />
                  QUALITY
                </TabsTrigger>
                <TabsTrigger value="tech" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Code className="h-3 w-3 mr-1" />
                  TECH
                </TabsTrigger>
                <TabsTrigger value="system" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Cpu className="h-3 w-3 mr-1" />
                  SYSTEM
                </TabsTrigger>
                <TabsTrigger value="network" className="font-mono text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Globe className="h-3 w-3 mr-1" />
                  NETWORK
                </TabsTrigger>
              </TabsList>

              <TabsContent value="projects" className="space-y-4 animate-fade-in">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </TabsContent>

              <TabsContent value="team" className="animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {team.map((member, i) => (
                    <TeamMember key={i} {...member} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="activity" className="animate-fade-in">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ActivityLog />
                  <Card className="border-primary/30 bg-card p-6">
                    <h3 className="text-sm font-mono font-bold text-primary mb-4 uppercase tracking-wider">
                      System Metrics
                    </h3>
                    <div className="space-y-4">
                      {[
                        { label: "CPU Usage", value: 48, color: "bg-accent" },
                        { label: "Memory", value: 62, color: "bg-primary" },
                        { label: "Network", value: 35, color: "bg-primary" },
                        { label: "Storage", value: 78, color: "bg-accent" },
                      ].map((metric) => (
                        <div key={metric.label}>
                          <div className="flex items-center justify-between text-xs font-mono mb-2">
                            <span className="text-muted-foreground">{metric.label}</span>
                            <span className="text-primary">{metric.value}%</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${metric.color} transition-all duration-500`}
                              style={{ width: `${metric.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="stats" className="animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "Total Downloads", value: "1.2M", icon: Download },
                    { title: "Avg Quality Score", value: "9.8/10", icon: Award },
                    { title: "Release Speed", value: "2.3 ch/day", icon: Zap },
                    { title: "Uptime", value: "99.9%", icon: Shield },
                    { title: "Languages", value: "12", icon: Globe },
                    { title: "Servers", value: "8", icon: Database },
                  ].map((stat, i) => (
                    <Card key={i} className="border-primary/30 bg-card p-6 hover:border-primary transition-all group">
                      <div className="flex items-center justify-between mb-3">
                        <stat.icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors" />
                        <div className="text-right">
                          <div className="text-2xl font-bold font-mono text-primary">{stat.value}</div>
                          <div className="text-xs font-mono text-muted-foreground">{stat.title}</div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="quality" className="animate-fade-in">
                <Card className="border-primary/30 bg-card p-8">
                  <h2 className="text-2xl font-bold font-mono text-primary mb-6">Quality Standards</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { title: "Translation Accuracy", score: 98, desc: "Native speaker verification" },
                      { title: "Image Quality", score: 95, desc: "4K upscaling & cleaning" },
                      { title: "Typesetting", score: 97, desc: "Professional lettering" },
                      { title: "Proofreading", score: 99, desc: "Multi-stage QC process" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm text-foreground">{item.title}</span>
                          <span className="font-mono text-sm text-primary">{item.score}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-primary transition-all duration-1000"
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="tech" className="animate-fade-in">
                <Card className="border-primary/30 bg-card p-8">
                  <h2 className="text-2xl font-bold font-mono text-primary mb-6">Technology Stack</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      "AI Translation", "OCR Engine", "Image Processing", "CDN Network",
                      "Cloud Storage", "Auto QC", "Version Control", "API Integration",
                      "Analytics", "Security", "Automation", "Blockchain"
                    ].map((tech, i) => (
                      <Badge key={i} variant="outline" className="border-primary/30 text-primary font-mono py-2 justify-center">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-primary/30 bg-card p-6">
                    <h3 className="text-sm font-mono font-bold text-primary mb-4">Server Status</h3>
                    <div className="space-y-3">
                      {[
                        { name: "Main Server", status: "ONLINE", ping: "12ms" },
                        { name: "Backup Server", status: "ONLINE", ping: "15ms" },
                        { name: "CDN Edge", status: "ONLINE", ping: "8ms" },
                        { name: "Database", status: "ONLINE", ping: "5ms" },
                      ].map((server, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded border border-primary/20">
                          <span className="font-mono text-xs">{server.name}</span>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-muted-foreground">{server.ping}</span>
                            <Badge className="bg-accent/20 text-accent border-accent/30 text-[10px]">
                              {server.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="border-primary/30 bg-card p-6">
                    <h3 className="text-sm font-mono font-bold text-primary mb-4">Resource Usage</h3>
                    <div className="space-y-4">
                      {[
                        { label: "Bandwidth", value: "2.4 TB/mo", usage: 45 },
                        { label: "Storage", value: "156 GB", usage: 67 },
                        { label: "API Calls", value: "1.2M/mo", usage: 52 },
                        { label: "Active Users", value: "3.5K", usage: 78 },
                      ].map((resource, i) => (
                        <div key={i}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs text-muted-foreground">{resource.label}</span>
                            <span className="font-mono text-xs text-primary">{resource.value}</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-500"
                              style={{ width: `${resource.usage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="network" className="animate-fade-in">
                <Card className="border-primary/30 bg-card p-8">
                  <h2 className="text-2xl font-bold font-mono text-primary mb-6">Network Overview</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { region: "North America", nodes: 12, latency: "8ms", status: "optimal" },
                      { region: "Europe", nodes: 8, latency: "12ms", status: "optimal" },
                      { region: "Asia Pacific", nodes: 15, latency: "6ms", status: "optimal" },
                      { region: "South America", nodes: 4, latency: "18ms", status: "good" },
                      { region: "Middle East", nodes: 3, latency: "22ms", status: "good" },
                      { region: "Africa", nodes: 2, latency: "35ms", status: "fair" },
                    ].map((region, i) => (
                      <Card key={i} className="border-primary/20 bg-secondary/30 p-4">
                        <h4 className="font-mono text-sm font-bold text-primary mb-3">{region.region}</h4>
                        <div className="space-y-2 text-xs font-mono">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Nodes:</span>
                            <span className="text-foreground">{region.nodes}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Latency:</span>
                            <span className="text-accent">{region.latency}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Status:</span>
                            <Badge variant="outline" className="border-accent/30 text-accent text-[10px]">
                              {region.status.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 border-t border-primary/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold font-mono text-primary mb-4">
              JOIN THE REVOLUTION
            </h2>
            <p className="text-muted-foreground font-mono mb-8 max-w-2xl mx-auto">
              We're always looking for talented translators, cleaners, and typesetters to join our elite team.
            </p>
            <Link to="/join">
              <Button size="lg" className="bg-primary hover:bg-primary-glow text-primary-foreground font-mono shadow-glow">
                <Terminal className="mr-2 h-5 w-5" />
                APPLY NOW
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/30 bg-card/30 backdrop-blur mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground font-mono text-xs">
            <p>© 2025 NEXUSSCAN. ELITE SCANLATIONS.</p>
            <p className="mt-2 text-primary">SYSTEM UPTIME: 99.9% • SECURE CONNECTION ESTABLISHED</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
