import { Link } from "react-router-dom";
import { Star, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MangaCardProps {
  id: string;
  title: string;
  cover: string;
  rating: number;
  views: string;
  latestChapter: string;
  genres: string[];
}

export const MangaCard = ({ id, title, cover, rating, views, latestChapter, genres }: MangaCardProps) => {
  return (
    <Link to={`/manga/${id}`}>
      <Card className="group overflow-hidden border-border bg-card hover:border-primary transition-all duration-300 hover:shadow-glow">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img 
            src={cover} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <Star className="h-3 w-3 text-accent fill-accent" />
            <span className="text-xs font-semibold">{rating}</span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex flex-wrap gap-1 mb-2">
              {genres.slice(0, 2).map((genre) => (
                <span key={genre} className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {views}
            </span>
            <span>{latestChapter}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
};
