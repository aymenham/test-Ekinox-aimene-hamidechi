import { useState, useEffect } from "react";
import { Movie } from "../types/index";
import { moviesApi } from "../api/movies.api";

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setMovies(await moviesApi.getAll());
    } catch {
      setError("Failed to load movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return { movies, loading, error, reload: load };
}
