import { useEffect, useState } from "react";

interface NasaData {
  date: string;
  temperature: number;
  precipitation: number;
  radiation: number;
}

export default function Home() {
  const [data, setData] = useState<NasaData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/nasa?lat=40.71&lon=-74.01&start=20250101&end=20250103")
      .then(res => res.json())
      .then(data => {
        setData(data.data);
        setLoading(false);
      })
      .catch(err => console.error("NASA fetch error:", err));
  }, []);

  return (
    <div className="home-container" style={{ padding: "2rem" }}>
      <h1>🌍 NASA Weather Data (POWER API)</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="nasa-grid">
          {data.map((d, idx) => (
            <div key={idx} className="nasa-card" style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "1rem",
              margin: "1rem",
              backgroundColor: "#f5f5f5",
              width: "250px"
            }}>
              <h3>{d.date}</h3>
              <p>🌡️ Temp: {d.temperature} °C</p>
              <p>🌧️ Precip: {d.precipitation} mm</p>
              <p>☀️ Solar Rad: {d.radiation} W/m²</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
