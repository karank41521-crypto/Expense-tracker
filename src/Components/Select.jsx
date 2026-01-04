import React from "react";

export default function Select({
  label,
  id,
  error,
  value,
  onChange,
  options,
  defaultoption,
}) {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>

      <select
        id={id}
        value={value}
        onChange={onChange}
        className={error ? "error-border" : ""}
      >
        {defaultoption && <option value="">{defaultoption}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <p className="error">{error || ""}</p>
    </div>
  );
}
