import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, Heart, BookmarkPlus, Play } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const MangaDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="relative h-[400px] overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=1200")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="container mx-auto px-4 -mt-48 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 animate-fade-in">
          <Card className="w-full md:w-64 aspect-[3/4] overflow-hidden border-border shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400"
              alt="Manga Cover"
              className="w-full h-full object-cover"
            />
          </Card>

          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Demon Slayer: Kimetsu no Yaiba
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 text-accent fill-accent" />
                <span className="text-xl font-bold">9.2</span>
                <span className="text-muted-foreground">(12.5K votes)</span>
              </div>
              <div className="text-muted-foreground">2.5M views</div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {["Action", "Fantasy", "Supernatural"].map((genre) => (
                <span key={genre} className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-medium">
                  {genre}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link to={`/read/${id}/1`}>
                <Button className="bg-primary hover:bg-primary-glow text-primary-foreground shadow-glow">
                  <Play className="mr-2 h-5 w-5" />
                  Start Reading
                </Button>
              </Link>
              <Button variant="secondary" className="bg-secondary hover:bg-muted">
                <Heart className="mr-2 h-5 w-5" />
                Add to Favorites
              </Button>
              <Button variant="secondary" className="bg-secondary hover:bg-muted">
                <BookmarkPlus className="mr-2 h-5 w-5" />
                Bookmark
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold mb-2">Synopsis</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ever since the death of his father, the burden of supporting the family has fallen upon Tanjirou Kamado's shoulders. Though living impoverished on a remote mountain, the Kamado family are able to enjoy a relatively peaceful and happy life. One day, Tanjirou decides to go down to the local village to make a little money selling charcoal. On his way back, night falls, forcing Tanjirou to take shelter in the house of a strange man, who warns him of the existence of flesh-eating demons that lurk in the woods at night.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Latest Chapters</h2>
                <div className="space-y-2">
                  {[205, 204, 203, 202, 201].map((chapter) => (
                    <Link key={chapter} to={`/read/${id}/${chapter}`}>
                      <Card className="p-4 border-border hover:border-primary transition-all hover:shadow-glow cursor-pointer group">
                        <div className="flex items-center justify-between">
                          <span className="font-medium group-hover:text-primary transition-colors">
                            Chapter {chapter}
                          </span>
                          <span className="text-sm text-muted-foreground">2 days ago</span>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MangaDetail;
