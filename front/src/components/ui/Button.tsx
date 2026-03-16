import React from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md";
}

const styles: Record<Variant, React.CSSProperties> = {
  primary: { background: "#111", color: "#fff", border: "none" },
  secondary: { background: "#f4f4f4", color: "#111", border: "1px solid #ddd" },
  danger: {
    background: "#fff0f0",
    color: "#c0392b",
    border: "1px solid #f5c6cb",
  },
  ghost: { background: "transparent", color: "#111", border: "none" },
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  style,
  children,
  ...rest
}) => (
  <button
    style={{
      ...styles[variant],
      padding: size === "sm" ? "4px 10px" : "8px 16px",
      borderRadius: "6px",
      fontSize: size === "sm" ? "13px" : "14px",
      fontWeight: 600,
      cursor: "pointer",
      transition: "opacity .15s",
      ...style,
    }}
    {...rest}
  >
    {children}
  </button>
);
