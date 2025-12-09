import { useEffect } from "react";
import "../../css/componets/report/reportForm.css";

export default function ReportForm({
  street,
  setStreet,
  barangay,
  setBarangay,
  typeId,
  setTypeId,
  types,
  setTypes,
}) {
  useEffect(() => {
    fetch("http://localhost:5000/api/types")
      .then((res) => res.json())
      .then((data) => setTypes(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="reportForm">
      <h2>Report an Incident</h2>

      <label>Incident Type</label>
      <select value={typeId} onChange={(e) => setTypeId(e.target.value)}>
        <option value="" disabled>
          Select Incident Type
        </option>
        {types.map((t) => (
          <option key={t.id} value={t.id}>
            {t.type}
          </option>
        ))}
      </select>

      <div className="location">
        <label>Street</label>
        <input
          type="text"
          placeholder="Enter street name"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
        />

        <label>Barangay</label>
        <input
          type="text"
          placeholder="Enter barangay"
          value={barangay}
          onChange={(e) => setBarangay(e.target.value)}
        />
      </div>
    </div>
  );
}
