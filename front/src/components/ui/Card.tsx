import React from "react";

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid #eee",
      borderRadius: "10px",
      padding: "20px",
      ...style,
    }}
  >
    {children}
  </div>
);
