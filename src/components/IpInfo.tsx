import type { IpData } from "../types";

interface Props {
  ipData: IpData;
}

export default function IpInfo({ ipData }: Props) {
  const { ip, isp, location } = ipData;

  // OpenStreetMap Static Image URL
  const mapUrl = `https://static-maps.yandex.ru/1.x/?ll=${location.lng},${location.lat}&size=600,300&z=10&l=map&pt=${location.lng},${location.lat},pm2rdm`;

  return (
    <div>
      <p><strong>IP:</strong> {ip}</p>
      <p><strong>ISP:</strong> {isp}</p>
      <p>
        <strong>Location:</strong> {location.city}, {location.region}, {location.country}
      </p>
      <p><strong>Timezone:</strong> {location.timezone}</p>
      <p><strong>Coordinates:</strong> {location.lat}, {location.lng}</p>

      {/* OpenStreetMap Static Map */}
      <img src={mapUrl} alt="Location Map" />
    </div>
  );
}




