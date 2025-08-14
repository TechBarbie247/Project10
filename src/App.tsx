import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import type { IpData } from "./types";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [ipData, setIpData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <Router>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/ip">IP Tracker</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1>Welcome to IP Tracker</h1>} />
        <Route
          path="/ip"
          element={
            <div>
              <h2>IP Tracker</h2>
              <SearchBar
                setIpData={setIpData}
                setError={setError}
                setLoading={setLoading}
              />

              {loading && <p>Loading...</p>}
              {error && <p style={{ color: "red" }}>{error}</p>}

              {ipData && (
                <div style={{ marginTop: "20px" }}>
                  <p><strong>IP:</strong> {ipData.ip}</p>
                  <p>
                    <strong>Location:</strong> {ipData.location.city}, {ipData.location.region}, {ipData.location.country}
                  </p>
                  <p><strong>ISP:</strong> {ipData.isp}</p>
                  <p><strong>Timezone:</strong> {ipData.location.timezone}</p>

                  {/* Static map image */}
                  <img
            src={`https://maps.googleapis.com/maps/api/staticmap?center=${ipData.location.lat},${ipData.location.lng}&zoom=12&size=600x300&markers=color:red%7C${ipData.location.lat},${ipData.location.lng}&key=YOUR_REAL_KEY`}
            alt="Map"
          />
        </div>
              )}
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
