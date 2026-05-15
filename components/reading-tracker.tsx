"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen, Loader2, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookCard } from "./book-card";
import { AddBookModal } from "./add-book-modal";
import { StatsBar } from "./stats-bar";
import { Book } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const CATEGORIES = [
  "All",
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

export function ReadingTracker() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editingBook, setEditingBook] = useState<Book | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .order("added_at", { ascending: false });

      if (error) throw error;
      setBooks(data || []);
    } catch (error: any) {
      console.error("Error fetching books:", error);
      toast.error("Failed to load books. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveBook = async (bookData: Omit<Book, "id" | "added_at">) => {
    try {
      if (editingBook) {
        // Update
        const { data, error } = await supabase
          .from("books")
          .update(bookData)
          .eq("id", editingBook.id)
          .select()
          .single();

        if (error) throw error;
        if (data) {
          setBooks((prev) => prev.map((b) => (b.id === data.id ? data : b)));
          toast.success("Book updated successfully!");
        }
      } else {
        // Insert
        const { data, error } = await supabase
          .from("books")
          .insert([bookData])
          .select()
          .single();

        if (error) throw error;
        if (data) {
          setBooks((prev) => [data, ...prev]);
          toast.success("Book added successfully!");
        }
      }
    } catch (error: any) {
      console.error("Error saving book:", error);
      toast.error(`Failed to save book: ${error.message || "Unknown error"}`);
    } finally {
      setEditingBook(undefined);
    }
  };

  const handleDeleteBook = async (id: string) => {
    try {
      const { error } = await supabase.from("books").delete().eq("id", id);
      if (error) throw error;
      
      setBooks((prev) => prev.filter((book) => book.id !== id));
      toast.success("Book removed from shelf.");
    } catch (error: any) {
      console.error("Error deleting book:", error);
      toast.error("Failed to delete book.");
    }
  };

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === "All" || book.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [books, searchTerm, selectedCategory]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBook(undefined);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary-foreground" strokeWidth={2} />
            </div>
            <span className="text-foreground font-semibold text-lg tracking-tight">
              Reading Notes
            </span>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 rounded-xl"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add New Book</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
        <StatsBar books={books} />
      </div>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        {!isLoading && books.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border focus:ring-primary"
              />
            </div>
            <div className="w-full sm:w-48">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="bg-card border-border focus:ring-primary">
                  <div className="flex items-center gap-2">
                    <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                    <SelectValue placeholder="All Categories" />
                  </div>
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
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-muted-foreground animate-pulse">Loading your shelf...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-foreground font-semibold text-lg">Your shelf is empty</h2>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                Start tracking your reading journey by adding your first book.
              </p>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 rounded-xl mt-2"
            >
              <Plus className="w-4 h-4" />
              Add Your First Book
            </Button>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <Search className="w-12 h-12 text-muted-foreground/50" />
            <div>
              <h2 className="text-foreground font-semibold text-lg">No books found</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Try adjusting your search or category filter.
              </p>
              <Button 
                variant="link" 
                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
                className="mt-2 text-primary"
              >
                Clear all filters
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-foreground font-semibold text-lg">
                My Shelf
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"})
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {filteredBooks.map((book) => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  onDelete={handleDeleteBook} 
                  onEdit={handleEditClick}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <AddBookModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveBook}
        initialData={editingBook}
      />
    </div>
  );
}
