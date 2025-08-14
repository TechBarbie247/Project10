import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import type { IpData } from "./types";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [ipData, setIpData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mapUrl, setMapUrl] = useState(""); 

  // ✅ Fetch map image from SerpAPI
  const fetchMapFromSerpApi = async (lat: number, lng: number) => {
    try {
      const res = await fetch(
        `https://serpapi.com/search.json?engine=google_maps&q=${lat},${lng}&api_key=b1e1599d3303b47491e25a42194d6c23d981d1bf91232a1a039f1ee23daa9a8f`
      );
      const data = await res.json();

      if (data.maps_results && data.maps_results[0]?.thumbnail) {
        setMapUrl(data.maps_results[0].thumbnail);
      } else {
        setMapUrl(""); 
      }
    } catch (err) {
      console.error(err);
      setMapUrl("");
    }
  };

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
                onIpFetch={fetchMapFromSerpApi} // ✅ pass the function directly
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

                  {mapUrl ? (
                    <img
                      src={mapUrl}
                      alt="Map"
                      style={{ width: "100%", maxWidth: "600px", height: "auto" }}
                    />
                  ) : (
                    <p>Map not available</p>
                  )}
                </div>
              )}
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
