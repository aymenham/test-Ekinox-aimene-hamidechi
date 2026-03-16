import React from "react";

interface EmptyStateProps {
  message: string;
  icon?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message,
  icon = "🎬",
}) => (
  <div
    style={{
      textAlign: "center",
      padding: "48px 24px",
      color: "#aaa",
    }}
  >
    <div style={{ fontSize: "40px", marginBottom: "12px" }}>{icon}</div>
    <p style={{ fontSize: "14px" }}>{message}</p>
  </div>
);
