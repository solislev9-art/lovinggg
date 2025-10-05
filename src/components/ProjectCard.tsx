import { Link } from "react-router-dom";
import { Star, Users, Clock, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  id: string;
  title: string;
  cover: string;
  status: string;
  chapters: number;
  readers: string;
  lastUpdate: string;
  genres: string[];
  progress: number;
}

export const ProjectCard = ({ 
  id, title, cover, status, chapters, readers, lastUpdate, genres, progress 
}: ProjectCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-border hover:border-primary transition-all duration-300 bg-card">
      <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative flex flex-col md:flex-row gap-4 p-4">
        <div className="relative w-full md:w-32 aspect-[3/4] md:aspect-auto overflow-hidden rounded border border-primary/30">
          <img 
            src={cover} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2">
            <Badge className="bg-primary/90 text-primary-foreground text-[10px] font-mono border-none">
              {status}
            </Badge>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <Link to={`/manga/${id}`}>
              <h3 className="text-lg font-bold font-mono text-foreground group-hover:text-primary transition-colors mb-2">
                {title}
              </h3>
            </Link>
            
            <div className="flex flex-wrap gap-1.5 mb-3">
              {genres.map((genre) => (
                <Badge 
                  key={genre} 
                  variant="outline" 
                  className="text-[10px] font-mono border-primary/30 text-primary"
                >
                  {genre}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs font-mono mb-3">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Star className="h-3 w-3 text-accent" />
                <span>{chapters} CH</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-3 w-3 text-primary" />
                <span>{readers}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{lastUpdate}</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">PROGRESS</span>
                <span className="text-primary">{progress}%</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-primary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <Link to={`/manga/${id}`}>
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full mt-3 text-xs font-mono border border-primary/30 hover:bg-primary/10 hover:border-primary group/btn"
            >
              VIEW PROJECT
              <ChevronRight className="h-3 w-3 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};
