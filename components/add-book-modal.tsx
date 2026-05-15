"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "./star-rating";
import { Book } from "@/lib/types";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
  "Fiction",
  "Non-Fiction",
  "Business",
  "Self-Improvement",
  "Science Fiction",
  "Fantasy",
  "Biography",
  "History",
  "Technology",
  "Other",
];

interface AddBookModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (book: Omit<Book, "id" | "added_at">) => void;
  initialData?: Book;
}

export function AddBookModal({ open, onClose, onSave, initialData }: AddBookModalProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setAuthor(initialData.author);
      setRating(initialData.rating);
      setNotes(initialData.notes || "");
      setCategory(initialData.category || "");
    } else if (open) {
      handleReset();
    }
  }, [initialData, open]);

  const handleSave = () => {
    if (!title.trim() || !author.trim()) return;
    onSave({
      title: title.trim(),
      author: author.trim(),
      rating,
      notes: notes.trim(),
      category: category || "Other",
    });
    if (!initialData) handleReset();
    onClose();
  };

  const handleReset = () => {
    setTitle("");
    setAuthor("");
    setRating(0);
    setNotes("");
    setCategory("");
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const isValid = title.trim().length > 0 && author.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-md bg-card border-border shadow-xl rounded-2xl">
        <DialogHeader className="pb-2">
          <DialogTitle className="text-foreground text-xl font-semibold">
            {initialData ? "Edit Book" : "Add a New Book"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            {initialData 
              ? "Update the details of this book in your collection." 
              : "Record a book you've read along with your rating and thoughts."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 pt-2">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title" className="text-foreground font-medium text-sm">
              Book Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="e.g. The Great Gatsby"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-background border-border focus-visible:ring-primary"
            />
          </div>

          {/* Author */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="author" className="text-foreground font-medium text-sm">
              Author <span className="text-destructive">*</span>
            </Label>
            <Input
              id="author"
              placeholder="e.g. F. Scott Fitzgerald"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="bg-background border-border focus-visible:ring-primary"
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="category" className="text-foreground font-medium text-sm">
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="bg-background border-border focus:ring-primary">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Rating */}
          <div className="flex flex-col gap-1.5">
            <Label className="text-foreground font-medium text-sm">Your Rating</Label>
            <div className="flex items-center gap-3">
              <StarRating value={rating} onChange={setRating} size="lg" />
              {rating > 0 && (
                <span className="text-sm text-muted-foreground">
                  {["", "Poor", "Fair", "Good", "Great", "Excellent"][rating]}
                </span>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notes" className="text-foreground font-medium text-sm">
              Personal Notes &amp; Review
            </Label>
            <Textarea
              id="notes"
              placeholder="What did you think? Any memorable quotes or moments..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="bg-background border-border focus-visible:ring-primary resize-none leading-relaxed"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              onClick={handleSave}
              disabled={!isValid}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {initialData ? "Update Book" : "Save Book"}
            </Button>
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 border-border text-foreground hover:bg-muted"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
