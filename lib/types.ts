export interface Book {
  id: string;
  title: string;
  author: string;
  rating: number;
  notes: string;
  category?: string;
  cover_url?: string;
  added_at: string;
}
