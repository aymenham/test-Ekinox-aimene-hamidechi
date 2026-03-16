import { Movie } from "../types/index";

const BASE = "/api/movies";

export const moviesApi = {
  getAll: (): Promise<Movie[]> => fetch(BASE).then((r) => r.json()),

  create: (data: {
    title: string;
    price: number;
    sagaId?: number;
  }): Promise<Movie> =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  update: (
    id: number,
    data: { title?: string; price?: number; sagaId?: number | null },
  ): Promise<Movie> =>
    fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  remove: (id: number): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then(() => undefined),
};
