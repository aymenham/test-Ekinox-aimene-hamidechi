import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Badge } from "./ui/Badge";

interface NavbarProps {
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const location = useLocation();

  const linkStyle = (path: string): React.CSSProperties => ({
    textDecoration: "none",
    color: location.pathname === path ? "#111" : "#888",
    fontWeight: location.pathname === path ? 700 : 400,
    fontSize: "14px",
    padding: "6px 0",
    borderBottom:
      location.pathname === path ? "2px solid #111" : "2px solid transparent",
  });

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: "60px",
        borderBottom: "1px solid #eee",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <span
        style={{ fontWeight: 800, fontSize: "16px", letterSpacing: "-0.5px" }}
      >
        Movies
      </span>
      <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
        <Link to="/" style={linkStyle("/")}>
          Catalogue
        </Link>
        <Link to="/cart" style={linkStyle("/cart")}>
          Panier <Badge count={cartCount} />
        </Link>
        <Link to="/backoffice" style={linkStyle("/backoffice")}>
          Back Office
        </Link>
      </div>
    </nav>
  );
};
