import IncidentList from "../components/list/incidentList";
import Legend from "../components/list/legend";
import { ExNavbar } from "../components/navbar";
import Sidebar from "../components/sidebar";
import "../css/pages/list.css";
import { useState } from "react";

export default function List() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return (
    <>
      <div className="list">
        <header>
          <ExNavbar toggleSidebar={toggleSidebar} />
        </header>
        <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
        <main>
          <div className="incident-list">
            <Legend />
            <IncidentList />
          </div>
        </main>
      </div>
    </>
  );
}
