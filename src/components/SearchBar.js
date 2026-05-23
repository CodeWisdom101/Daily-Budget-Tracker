import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search transactions..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}