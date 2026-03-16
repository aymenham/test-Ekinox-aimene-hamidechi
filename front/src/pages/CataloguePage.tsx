import React, { useMemo } from "react";
import { Movie } from "../types";
import { useMovies } from "../hooks/useMovies";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";

interface CataloguePageProps {
  onAddToCart: (movie: Movie) => void;
  cartMovieIds: number[];
}

const MovieCard: React.FC<{
  movie: Movie;
  quantityInCart: number;
  onAdd: () => void;
}> = React.memo(({ movie, quantityInCart, onAdd }) => (
  <Card
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    }}
  >
    {movie.saga && (
      <span
        style={{
          fontSize: "11px",
          fontWeight: 700,
          color: "#888",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {movie.saga.name}
      </span>
    )}
    <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700 }}>
      {movie.title}
    </h3>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "auto",
      }}
    >
      <span style={{ fontWeight: 800, fontSize: "18px" }}>{movie.price} €</span>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {quantityInCart > 0 && (
          <span style={{ fontSize: "13px", color: "#888" }}>
            ×{quantityInCart}
          </span>
        )}
        <Button variant="primary" size="sm" onClick={onAdd}>
          + Ajouter
        </Button>
      </div>
    </div>
  </Card>
));

export const CataloguePage: React.FC<CataloguePageProps> = ({
  onAddToCart,
  cartMovieIds,
}) => {
  const { movies, loading, error } = useMovies();

  const quantityMap = useMemo(() => {
    const map: Record<number, number> = {};
    for (const id of cartMovieIds) {
      map[id] = (map[id] ?? 0) + 1;
    }
    return map;
  }, [cartMovieIds]);

  if (loading)
    return <p style={{ padding: "32px", color: "#aaa" }}>Chargement…</p>;
  if (error) return <p style={{ padding: "32px", color: "red" }}>{error}</p>;
  if (!movies.length) return <EmptyState message="Aucun film disponible" />;

  const sagaMovies = movies.filter((m) => m.saga);
  const otherMovies = movies.filter((m) => !m.saga);

  const renderGroup = (title: string, list: Movie[]) =>
    list.length ? (
      <section style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "#888",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "16px",
          }}
        >
          {title}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "16px",
          }}
        >
          {list.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              quantityInCart={quantityMap[m.id] ?? 0}
              onAdd={() => onAddToCart(m)}
            />
          ))}
        </div>
      </section>
    ) : null;

  return (
    <div style={{ padding: "32px" }}>
      <h1 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "24px" }}>
        Catalogue
      </h1>
      {renderGroup("Sagas", sagaMovies)}
      {renderGroup("Autres films", otherMovies)}
    </div>
  );
};
