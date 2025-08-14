import { useState, type FormEvent } from "react";

interface SearchBarProps {
  onSearch: (ip: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSearch(input.trim());
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem", margin: "1rem 0" }}>
      <input
        type="text"
        placeholder="Enter IP address"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ flex: 1, padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{ padding: "0.5rem 1rem", borderRadius: "4px", backgroundColor: "#007bff", color: "#fff", border: "none" }}
      >
        Search
      </button>
    </form>
  );
}
