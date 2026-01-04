import React from "react";

export default function Input({ label, id, error, value, onChange }) {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        value={value}
        onChange={onChange}
        className={error ? "error-border" : ""}
      />

      <p className="error">{error || ""}</p>
    </div>
  );
}
