import "../../css/componets/list/legend.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Legend() {
  const [risks, setRisks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/risks") // your risk table endpoint
      .then((res) => setRisks(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Function to map risk name to color
  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case "high":
        return "red";
      case "normal":
        return "yellow";
      case "low":
        return "green";
      default:
        return "#ccc";
    }
  };

  return (
    <div className="legend-container">
      <div className="risk-legend">
        <h3>Risk Legend</h3>
        {risks.map((risk) => (
          <div
            key={risk.id}
            className="risk-item"
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "5px",
            }}
          >
            <span
              className="color-box"
              style={{
                width: "20px",
                height: "20px",
                display: "inline-block",
                backgroundColor: getRiskColor(risk.risk),
                marginRight: "10px",
                borderRadius: "3px",
              }}
            ></span>
            <span>{risk.risk}</span>
          </div>
        ))}
      </div>

      <div className="hotlines" style={{ marginTop: "20px" }}>
        <h3>Emergency Hotlines</h3>
        <ul>
          <li>Bulan Police: 0909-812-7615</li>
          <li>Bulan Fire Station: 0930-138-2814 / 0920-989-5865</li>
          <li>Bulan Rescue: 0961-823-4132</li>
        </ul>
      </div>
    </div>
  );
}
