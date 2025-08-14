import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { IpData } from "../types";
import L from "leaflet"; 
import "leaflet/dist/leaflet.css";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface MapDisplayProps {
  ipInfo: IpData;
}

export default function MapDisplay({ ipInfo }: MapDisplayProps) {
  const { lat, lng } = ipInfo.location;

  return (
     <div style={{ height: "400px", width: "100%" }}>
      <MapContainer center={[lat, lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={[lat, lng]} icon={defaultIcon}>
          <Popup>
            {ipInfo.ip} - {ipInfo.location.city}, {ipInfo.location.region}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}