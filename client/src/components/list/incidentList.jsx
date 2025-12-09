import "../../css/componets/list/incidentList.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function IncidentList() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/report/reports")
      .then((res) => setReports(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Optional: color code risk levels
  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case "high":
        return "red";
      case "normal":
        return "yellow";
      case "low":
        return "green";
      default:
        return "black";
    }
  };

  return (
    <div className="incidentList-container">
      <div className="actual-list">
        <h2>Areas that are prone to incidents</h2>
        <p>
          The system analyzes historical data to pinpoint road segments
          requiring immediate attention. This report updates in real-time.
        </p>
        <div className="table-contents">
          <table>
            <thead>
              <tr>
                <th>Location</th>
                <th>Incident Type</th>
                <th>Description</th>
                <th>Risk Level</th>
                <th>Reported By</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((item) => (
                <tr key={item.id}>
                  <td>{`${item.street}, ${item.barangay}`}</td>
                  <td>{item.type_name}</td>
                  <td>{item.description}</td>
                  <td style={{ color: getRiskColor(item.risk_name) }}>
                    {item.risk_name}
                  </td>
                  <td>{item.reporter_email}</td>
                  <td>
                    {item.image ? (
                      <img
                        src={`http://localhost:5000/static/uploads/${item.image}`}
                        alt="incident"
                        width={100}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
