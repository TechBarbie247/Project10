import { useState, useEffect } from "react";
import { fetchIpData } from "../utils/fetchIp";
import type { IpData } from "../types";

interface Props {
  setIpData: React.Dispatch<React.SetStateAction<IpData | null>>;
  setError: React.Dispatch<React.SetStateAction<string>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  onIpFetch: (lat: number, lng: number) => Promise<void>;
}

export default function SearchBar({
  setIpData,
  setError,
  setLoading,
  onIpFetch
}: Props) {
  const [input, setInput] = useState(""); // ✅ Added state for the input field

  useEffect(() => {
    handleFetch();
  }, []);

  const handleFetch = async (ip?: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchIpData(ip);
      setIpData(data);

      // ✅ Call onIpFetch to update the map
      await onIpFetch(data.location.lat, data.location.lng);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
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
