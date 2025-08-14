import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import type { IpData } from "./types";
import { fetchIpData } from "./utils/fetchIp";
import SearchBar from "./components/SearchBar";
import IpDetails from "./components/IpDetails";
import MapDisplay from "./components/MapDisplay";

export default function App() {
  const [ipInfo, setIpInfo] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (ip: string) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchIpData(ip);
      setIpInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/">Home</Link> | <Link to="/ip">IP Tracker</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome to IP Tracker</h1>} />
        <Route
          path="/ip"
          element={
            <div>
              <h2>IP Tracker</h2>
              <SearchBar onSearch={handleSearch} />
              {loading && <p>Loading...</p>}
              {error && <p style={{ color: "red" }}>{error}</p>}
              {ipInfo && (
                <>
                  <IpDetails ipInfo={ipInfo} />
                  <MapDisplay ipInfo={ipInfo} />
                </>
              )}
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
