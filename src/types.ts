export interface Track {
  id: string;
  slug: string;
  title: string;
  artist_name: string;
  description: string | null;
  genre: string | null;
  mood: string | null;
  bpm: number | null;
  language: string | null;
  preview_object_key: string | null;
  cover_object_key: string | null;
}
