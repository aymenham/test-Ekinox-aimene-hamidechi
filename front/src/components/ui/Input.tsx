import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, ...rest }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
    {label && (
      <label
        htmlFor={id}
        style={{ fontSize: "13px", fontWeight: 600, color: "#555" }}
      >
        {label}
      </label>
    )}
    <input
      id={id}
      style={{
        padding: "8px 12px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        fontSize: "14px",
        outline: "none",
        width: "100%",
        boxSizing: "border-box",
      }}
      {...rest}
    />
  </div>
);
