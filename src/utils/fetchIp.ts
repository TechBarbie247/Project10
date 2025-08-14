import type { IpData } from "../types/index";

 const API_KEY = "at_AUUO9GNB2fNTLiQpRk6kbEzkN5u3s";

export const fetchIpData = async (ip?: string): Promise<IpData> => {
  const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}${ip ? `&ipAddress=${ip}` : ""}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch IP data");
  const data = await response.json();
  return data;
};