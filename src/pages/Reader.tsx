import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Settings, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";

const Reader = () => {
  const { id, chapter } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 24;

  // Mock manga pages
  const pages = Array.from({ length: totalPages }, (_, i) => 
    `https://images.unsplash.com/photo-${1612178537253 + i}-bccd437b730e?w=800&h=1200&fit=crop`
  );

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Reader Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={`/manga/${id}`}>
              <Button size="icon" variant="ghost">
                <X className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold">Demon Slayer</h1>
              <p className="text-sm text-muted-foreground">Chapter {chapter}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden md:block">
              Page {currentPage} / {totalPages}
            </span>
            <Button size="icon" variant="ghost">
              <Settings className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="ghost">
              <Maximize className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Reader Content */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="max-w-4xl w-full animate-fade-in">
          <Card className="overflow-hidden border-border bg-card">
            <img 
              src={pages[currentPage - 1]}
              alt={`Page ${currentPage}`}
              className="w-full h-auto"
            />
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-6">
            <Button 
              onClick={prevPage}
              disabled={currentPage === 1}
              variant="secondary"
              className="bg-secondary hover:bg-muted"
            >
              <ChevronLeft className="mr-2 h-5 w-5" />
              Previous
            </Button>

            <div className="text-sm font-medium">
              {currentPage} / {totalPages}
            </div>

            <Button 
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="bg-primary hover:bg-primary-glow text-primary-foreground"
            >
              Next
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Page Thumbnails */}
          <div className="mt-8 grid grid-cols-6 md:grid-cols-12 gap-2">
            {pages.map((page, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`aspect-[3/4] overflow-hidden rounded border-2 transition-all ${
                  currentPage === index + 1 
                    ? 'border-primary ring-2 ring-primary/50' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <img 
                  src={page}
                  alt={`Page ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to={`/read/${id}/${Number(chapter) - 1}`}>
            <Button variant="secondary" className="bg-secondary hover:bg-muted">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous Chapter
            </Button>
          </Link>
          <Link to={`/read/${id}/${Number(chapter) + 1}`}>
            <Button className="bg-primary hover:bg-primary-glow text-primary-foreground">
              Next Chapter
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Reader;
