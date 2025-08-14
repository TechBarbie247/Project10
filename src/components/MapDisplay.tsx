import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { IpData } from "../types";
import "leaflet/dist/leaflet.css";

interface MapDisplayProps {
  ipData: IpData | null;
}

export default function MapDisplay({ ipData }: MapDisplayProps) {
  if (!ipData) return null;

  const { lat, lng } = ipData.location;

  return (
    <MapContainer center={[lat, lng]} zoom={13} style={{ height: "400px", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Marker position={[lat, lng]}>
        <Popup>
          {ipData.ip} - {ipData.location.city}, {ipData.location.region}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
