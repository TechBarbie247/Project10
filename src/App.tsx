import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { IpData } from "./types";
import { fetchIpData } from "./utils/fetchIp";
import MapDisplay from "./components/MapDisplay";

export default function App() {
  const [ipData, setIpData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchIpData();
      setIpData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | <Link to="/ip">IP Tracker</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome to IP Tracker</h1>} />
        <Route
          path="/ip"
          element={
            <div>
              <h2>IP Tracker</h2>
              <button onClick={handleFetch}>Fetch IP Info</button>
              {loading && <p>Loading...</p>}
              {error && <p style={{ color: "red" }}>{error}</p>}
              {ipData && <MapDisplay ipData={ipData} />}
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
