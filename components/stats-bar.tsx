import { Book } from "@/lib/types";
import { BookOpen, Star } from "lucide-react";

interface StatsBarProps {
  books: Book[];
}

export function StatsBar({ books }: StatsBarProps) {
  const totalBooks = books.length;
  const avgRating =
    totalBooks > 0
      ? (books.reduce((sum, b) => sum + b.rating, 0) / totalBooks).toFixed(1)
      : "—";

  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
          <BookOpen className="w-4.5 h-4.5 text-accent-foreground" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground leading-none mb-0.5">Books Read</p>
          <p className="text-xl font-semibold text-foreground leading-none">{totalBooks}</p>
        </div>
      </div>

      <div className="h-8 w-px bg-border" aria-hidden="true" />

      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
          <Star className="w-4.5 h-4.5 text-accent-foreground" strokeWidth={1.8} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground leading-none mb-0.5">Avg. Rating</p>
          <p className="text-xl font-semibold text-foreground leading-none">{avgRating}</p>
        </div>
      </div>
    </div>
  );
}
