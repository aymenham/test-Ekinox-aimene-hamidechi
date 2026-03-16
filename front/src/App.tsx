import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useCart } from "./hooks/useCart";
import { useMovies } from "./hooks/useMovies";
import { Navbar } from "./components/Navbar";
import { CataloguePage } from "./pages/CataloguePage";
import { CartPage } from "./pages/CartPage";
import { BackOfficePage } from "./pages/BackOfficePage";
import { Movie } from "./types";

const App: React.FC = () => {
  const {
    cart,
    breakdown,
    computing,
    totalItems,
    add,
    remove,
    decrement,
    clear,
    compute,
  } = useCart();

  const { movies } = useMovies();

  const handleAddToCart = (movie: Movie) => add(movie);

  const handleAddById = (movieId: number) => {
    const movie = movies.find((m) => m.id === movieId);
    if (movie) add(movie);
  };

  const cartMovieIds = cart.flatMap((e) => Array(e.quantity).fill(e.movie.id));

  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          background: "#f9f9f9",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <Navbar cartCount={totalItems} />
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <CataloguePage
                  onAddToCart={handleAddToCart}
                  cartMovieIds={cartMovieIds}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <CartPage
                  cart={cart}
                  breakdown={breakdown}
                  computing={computing}
                  onAdd={handleAddById}
                  onDecrement={decrement}
                  onRemove={remove}
                  onClear={clear}
                  onCompute={compute}
                />
              }
            />
            <Route path="/backoffice" element={<BackOfficePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
