import Image from "next/image";
import { StarRating } from "./star-rating";
import { Book } from "@/lib/types";
import { Trash2, Tag, Edit } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
interface BookCardProps {
  book: Book;
  onDelete?: (id: string) => void;
  onEdit?: (book: Book) => void;
}

export function BookCard({ book, onDelete, onEdit }: BookCardProps) {
  return (
    <article className="group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col relative">
      {/* Actions */}
      <div className="absolute top-2 right-2 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {onEdit && (
          <Button
            variant="secondary"
            size="icon"
            className="w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:bg-background"
            onClick={() => onEdit(book)}
          >
            <Edit className="w-4 h-4 text-foreground" />
          </Button>
        )}
        {onDelete && (
          <Button
            variant="destructive"
            size="icon"
            className="w-8 h-8 rounded-full"
            onClick={() => onDelete(book.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>


      {/* Cover Image */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={book.cover_url || "/book-placeholder.jpg"}
          alt={`Cover of ${book.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div>
          <h3 className="font-semibold text-foreground text-balance leading-snug line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
          {book.category && (
            <div className="flex items-center gap-1 mt-1.5">
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-medium bg-muted text-muted-foreground border-none">
                <Tag className="w-2.5 h-2.5 mr-1" />
                {book.category}
              </Badge>
            </div>
          )}
        </div>

        <StarRating value={book.rating} readonly size="sm" />

        {book.notes && (
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mt-1">
            {book.notes}
          </p>
        )}
      </div>
    </article>
  );
}
