import { useState, useEffect } from "react";
import { fetchIpData } from "../utils/fetchIp";
import type { IpData } from "../types";

interface Props {
  setIpData: (data: IpData) => void;
  setError: (msg: string) => void;
  setLoading: (val: boolean) => void;
}

export default function SearchBar({ setIpData, setError, setLoading }: Props) {
  const [input, setInput] = useState("");

  // Auto-fetch user's IP on page load
  useEffect(() => {
    handleFetch();
  }, []);

  const handleFetch = async (ip?: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchIpData(ip);
      setIpData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;
    handleFetch(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter IP address"
      />
      <button type="submit">Search</button>
    </form>
  );
}
