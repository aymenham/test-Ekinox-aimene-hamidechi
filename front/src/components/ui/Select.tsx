import React from "react";

interface Option {
  value: string | number;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Option[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  id,
  options,
  ...rest
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
    {label && (
      <label
        htmlFor={id}
        style={{ fontSize: "13px", fontWeight: 600, color: "#555" }}
      >
        {label}
      </label>
    )}
    <select
      id={id}
      style={{
        padding: "8px 12px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        fontSize: "14px",
        background: "#fff",
      }}
      {...rest}
    >
      <option value="">— Select —</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);
