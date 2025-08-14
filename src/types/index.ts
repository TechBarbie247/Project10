

export interface IpLocation {
  city: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
}

export interface IpData {
  ip: string;
  location: IpLocation;
  isp: string;
}