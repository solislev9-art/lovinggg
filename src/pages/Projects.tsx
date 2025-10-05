import { Navigation } from "@/components/Navigation";
import { ScanLines } from "@/components/ScanLines";
import { ProjectCard } from "@/components/ProjectCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, SortDesc } from "lucide-react";
import { useState } from "react";

const allProjects = [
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
  {
    id: "4",
    title: "Ghost Protocol",
    cover: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400",
    status: "ONGOING",
    chapters: 28,
    readers: "1.5K",
    lastUpdate: "3h ago",
    genres: ["Thriller", "Supernatural"],
    progress: 76,
  },
  {
    id: "5",
    title: "Quantum Blade",
    cover: "https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=400",
    status: "COMPLETED",
    chapters: 156,
    readers: "5.2K",
    lastUpdate: "1mo ago",
    genres: ["Action", "Fantasy"],
    progress: 100,
  },
];

const genres = ["All", "Action", "Sci-Fi", "Mystery", "Thriller", "Drama", "Fantasy", "Mecha", "Supernatural"];
const statuses = ["All", "ONGOING", "NEW", "COMPLETED", "HIATUS"];

const Projects = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  return (
    <div className="min-h-screen bg-background">
      <ScanLines />
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-primary" style={{ textShadow: 'var(--text-glow)' }}>
              ACTIVE
            </span>
            <span className="text-accent"> PROJECTS</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            Browse our current scanlation projects
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
              <Input 
                placeholder="SEARCH PROJECTS..." 
                className="pl-10 bg-secondary border-primary/30 font-mono text-xs uppercase focus:border-primary focus:shadow-glow"
              />
            </div>
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 font-mono text-xs">
              <Filter className="h-4 w-4 mr-2" />
              FILTER
            </Button>
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 font-mono text-xs">
              <SortDesc className="h-4 w-4 mr-2" />
              SORT
            </Button>
          </div>

          {/* Genre Filter */}
          <div>
            <h3 className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">Genre</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Badge
                  key={genre}
                  variant={selectedGenre === genre ? "default" : "outline"}
                  className={`cursor-pointer font-mono text-xs ${
                    selectedGenre === genre 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'border-primary/30 text-primary hover:bg-primary/10'
                  }`}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </Badge>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <h3 className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">Status</h3>
            <div className="flex flex-wrap gap-2">
              {statuses.map((status) => (
                <Badge
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  className={`cursor-pointer font-mono text-xs ${
                    selectedStatus === status 
                      ? 'bg-accent text-accent-foreground border-accent' 
                      : 'border-accent/30 text-accent hover:bg-accent/10'
                  }`}
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-4 animate-fade-in">
          {allProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
