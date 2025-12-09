import { HomeNavbar } from "../components/navbar";
import Main from "../components/home/main";
import "../css/pages/home.css";
import Sidebar from "../components/sidebar";
import { useState } from "react";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <header>
        <HomeNavbar toggleSidebar={toggleSidebar} />
      </header>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <main>
        <Main />
      </main>
    </>
  );
}
