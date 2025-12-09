import Logo from "../assets/reportLogo.png";
import "../css/componets/navbar.css";
import { Link } from "react-router-dom";

function HomeNavbar({ toggleSidebar }) {
  return (
    <>
      <div className="navbar">
        <nav>
          <div className="left-side">
            <img src={Logo} alt="Accident Report" />
            <h3>Accident Report</h3>
          </div>

          <div className="menu" onClick={toggleSidebar}>
            &#9776;
          </div>
        </nav>
      </div>
    </>
  );
}

function ExNavbar({ toggleSidebar }) {
  return (
    <>
      <div className="navbar">
        <nav>
          <Link to="/home">&laquo; Back</Link>
          <img src={Logo} />
          <div className="menu" onClick={toggleSidebar}>
            &#9776;
          </div>
        </nav>
      </div>
    </>
  );
}

export { HomeNavbar, ExNavbar };
