import type { IpData } from "../types";

interface IpDetailsProps {
  ipInfo: IpData;
}

export default function IpDetails({ ipInfo }: IpDetailsProps) {
  const { ip, location, isp } = ipInfo;

  return (
    <div style={{ marginBottom: "1rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
      <p><strong>IP:</strong> {ip}</p>
      <p><strong>City:</strong> {location.city}</p>
      <p><strong>Region:</strong> {location.region}</p>
      <p><strong>Country:</strong> {location.country}</p>
      <p><strong>Timezone:</strong> {location.timezone}</p>
      <p><strong>ISP:</strong> {isp}</p>
    </div>
  );
}


