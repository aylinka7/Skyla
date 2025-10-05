import fetch from "node-fetch";

export default async function nasaService(lat, lon, start, end) {
  const params = new URLSearchParams({
    start,
    end,
    latitude: lat,
    longitude: lon,
    community: "RE",
    parameters: "T2M,PRECTOTCORR,ALLSKY_SFC_SW_DWN",
    format: "JSON",
  });

  const url = `https://power.larc.nasa.gov/api/temporal/daily/point?${params.toString()}`;
  const response = await fetch(url);
  const json = await response.json();

  const temperature = json?.properties?.parameter?.T2M || {};
  const precipitation = json?.properties?.parameter?.PRECTOTCORR || {};
  const radiation = json?.properties?.parameter?.ALLSKY_SFC_SW_DWN || {};

  return {
    location: { lat, lon },
    data: Object.keys(temperature).map(date => ({
      date,
      temperature: temperature[date],
      precipitation: precipitation[date],
      radiation: radiation[date],
    })),
  };
}
