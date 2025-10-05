import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, TrendingUp } from "lucide-react";

export const Hero = () => {
  return (
    <div className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?q=80&w=2070")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-hero z-10" />
      
      <div className="container mx-auto px-4 relative z-20 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Your Gateway to
          <br />
          Endless Manga
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Discover thousands of manga series. Read, track, and enjoy your favorite stories with our modern platform.
        </p>
        
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/browse">
            <Button size="lg" className="bg-primary hover:bg-primary-glow text-primary-foreground shadow-glow">
              <BookOpen className="mr-2 h-5 w-5" />
              Start Reading
            </Button>
          </Link>
          <Link to="/popular">
            <Button size="lg" variant="secondary" className="bg-secondary hover:bg-muted">
              <TrendingUp className="mr-2 h-5 w-5" />
              Popular Manga
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <div className="text-3xl font-bold text-accent mb-1">10K+</div>
            <div className="text-sm text-muted-foreground">Manga Series</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-1">50K+</div>
            <div className="text-sm text-muted-foreground">Chapters</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-1">1M+</div>
            <div className="text-sm text-muted-foreground">Active Readers</div>
          </div>
        </div>
      </div>
    </div>
  );
};
