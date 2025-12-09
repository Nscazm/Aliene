import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExNavbar } from "../components/navbar";
import ReportForm from "../components/report/reportForm";
import ReportDescription from "../components/report/reportDescription";
import Sidebar from "../components/sidebar";
import "../css/pages/report.css";

export default function Report() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Form state
  const [street, setStreet] = useState("");
  const [barangay, setBarangay] = useState("");
  const [typeId, setTypeId] = useState("");
  const [types, setTypes] = useState([]);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId"); // now guaranteed to exist
    const formData = new FormData();
    formData.append("type_id", typeId);
    formData.append("street", street);
    formData.append("barangay", barangay);
    formData.append("description", description);
    formData.append("user_id", userId);
    if (image) formData.append("image", image);

    try {
      const res = await fetch("http://localhost:5000/report/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      alert(data.message);
      navigate("/home");
    } catch (err) {
      console.error(err);
      alert("Failed to submit report");
    }
  };

  return (
    <div className="report">
      <header>
        <ExNavbar toggleSidebar={toggleSidebar} />
      </header>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <main>
        <form onSubmit={handleSubmit}>
          <div className="form-input">
            <ReportForm
              street={street}
              setStreet={setStreet}
              barangay={barangay}
              setBarangay={setBarangay}
              typeId={typeId}
              setTypeId={setTypeId}
              types={types}
              setTypes={setTypes}
            />
            <ReportDescription
              description={description}
              setDescription={setDescription}
              image={image}
              setImage={setImage}
            />
          </div>
          <button type="submit">Report</button>
        </form>
      </main>
    </div>
  );
}
