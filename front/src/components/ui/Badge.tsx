import React from "react";

interface BadgeProps {
  count: number;
}

export const Badge: React.FC<BadgeProps> = ({ count }) => {
  if (count === 0) return null;
  return (
    <span
      style={{
        background: "#111",
        color: "#fff",
        borderRadius: "999px",
        padding: "2px 8px",
        fontSize: "12px",
        fontWeight: 700,
        marginLeft: "6px",
      }}
    >
      {count}
    </span>
  );
};
