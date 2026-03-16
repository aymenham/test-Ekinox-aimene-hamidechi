import React, { useEffect } from "react";
import { CartEntry, PricingBreakdown } from "../types";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";

interface CartPageProps {
  cart: CartEntry[];
  breakdown: PricingBreakdown | null;
  computing: boolean;
  onAdd: (movieId: number) => void;
  onDecrement: (movieId: number) => void;
  onRemove: (movieId: number) => void;
  onClear: () => void;
  onCompute: () => void;
}

const DiscountBadge: React.FC<{ percent: number }> = ({ percent }) => {
  if (percent === 0) return null;
  return (
    <span
      style={{
        background: "#e8f8e8",
        color: "#27ae60",
        borderRadius: "4px",
        padding: "2px 8px",
        fontSize: "12px",
        fontWeight: 700,
      }}
    >
      −{percent}%
    </span>
  );
};

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  breakdown,
  computing,
  onAdd,
  onDecrement,
  onRemove,
  onClear,
  onCompute,
}) => {
  useEffect(() => {
    if (cart.length > 0) onCompute();
  }, [cart]);

  if (!cart.length)
    return <EmptyState message="Votre panier est vide" icon="🛒" />;

  return (
    <div style={{ padding: "32px", maxWidth: "700px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h1 style={{ fontSize: "22px", fontWeight: 800, margin: 0 }}>Panier</h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          style={{ color: "#aaa" }}
        >
          Vider
        </Button>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        {cart.map((entry) => (
          <Card
            key={entry.movie.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "14px 20px",
            }}
          >
            <div style={{ flex: 1 }}>
              {entry.movie.saga && (
                <span
                  style={{ fontSize: "11px", color: "#aaa", fontWeight: 600 }}
                >
                  {entry.movie.saga.name}
                </span>
              )}
              <div style={{ fontWeight: 700, fontSize: "14px" }}>
                {entry.movie.title}
              </div>
              <div style={{ color: "#888", fontSize: "13px" }}>
                {entry.movie.price} € / unité
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onDecrement(entry.movie.id)}
              >
                −
              </Button>
              <span
                style={{
                  minWidth: "24px",
                  textAlign: "center",
                  fontWeight: 700,
                }}
              >
                {entry.quantity}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onAdd(entry.movie.id)}
              >
                +
              </Button>
            </div>

            <Button
              variant="danger"
              size="sm"
              onClick={() => onRemove(entry.movie.id)}
            >
              ✕
            </Button>
          </Card>
        ))}
      </div>

      {breakdown && (
        <Card style={{ background: "#fafafa" }}>
          <h2
            style={{ fontSize: "14px", fontWeight: 700, marginBottom: "16px" }}
          >
            Détail du prix
          </h2>
          {breakdown.lines.map((line, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "13px", flex: 1 }}>{line.label}</span>
              <DiscountBadge percent={line.discountPercent} />
              <div style={{ textAlign: "right" }}>
                {line.discountPercent > 0 && (
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#aaa",
                      textDecoration: "line-through",
                    }}
                  >
                    {line.subtotal.toFixed(2)} €
                  </div>
                )}
                <div style={{ fontWeight: 700, fontSize: "14px" }}>
                  {line.discountedSubtotal.toFixed(2)} €
                </div>
              </div>
            </div>
          ))}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "16px",
              paddingTop: "16px",
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: "18px" }}>
                Total : {breakdown.totalAfterDiscount.toFixed(2)} €
              </div>
              {breakdown.savings > 0 && (
                <div
                  style={{
                    color: "#27ae60",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  Vous économisez {breakdown.savings.toFixed(2)} €
                </div>
              )}
            </div>
            {computing && (
              <span style={{ color: "#aaa", fontSize: "13px" }}>Calcul…</span>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};
