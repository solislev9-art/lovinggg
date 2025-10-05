import { Navigation } from "@/components/Navigation";
import { MangaCard } from "@/components/MangaCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const genres = ["Action", "Romance", "Comedy", "Fantasy", "Horror", "Slice of Life", "Drama", "Sci-Fi"];

const mockManga = [
  {
    id: "1",
    title: "Demon Slayer: Kimetsu no Yaiba",
    cover: "https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400",
    rating: 9.2,
    views: "2.5M",
    latestChapter: "Ch. 205",
    genres: ["Action", "Fantasy"],
  },
  {
    id: "2",
    title: "One Piece",
    cover: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=400",
    rating: 9.5,
    views: "5M",
    latestChapter: "Ch. 1095",
    genres: ["Action", "Adventure"],
  },
  {
    id: "3",
    title: "My Hero Academia",
    cover: "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=400",
    rating: 8.8,
    views: "3.2M",
    latestChapter: "Ch. 403",
    genres: ["Action", "Fantasy"],
  },
  {
    id: "4",
    title: "Jujutsu Kaisen",
    cover: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400",
    rating: 9.1,
    views: "2.8M",
    latestChapter: "Ch. 245",
    genres: ["Action", "Horror"],
  },
  {
    id: "5",
    title: "Attack on Titan",
    cover: "https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=400",
    rating: 9.3,
    views: "4.1M",
    latestChapter: "Ch. 139",
    genres: ["Action", "Drama"],
  },
  {
    id: "6",
    title: "Spy x Family",
    cover: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400",
    rating: 8.9,
    views: "1.9M",
    latestChapter: "Ch. 92",
    genres: ["Comedy", "Slice of Life"],
  },
];

const Browse = () => {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
          Browse Manga
        </h1>

        <div className="mb-8">
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">Filter by Genre</h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedGenre === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedGenre(null)}
              className={selectedGenre === null ? "bg-primary text-primary-foreground" : ""}
            >
              All
            </Button>
            {genres.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre(genre)}
                className={selectedGenre === genre ? "bg-primary text-primary-foreground" : ""}
              >
                {genre}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-fade-in">
          {mockManga.map((manga) => (
            <MangaCard key={manga.id} {...manga} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
