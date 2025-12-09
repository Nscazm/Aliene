import "../css/componets/sidebar.css";
import { Link } from "react-router-dom";

export default function Sidebar({ isOpen }) {
  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <nav>
        <ul>
          <li>
            <Link to="/report">Report an Incident</Link>
          </li>
          <li>
            <Link to="/list">Check Incident</Link>
          </li>
          <li>
            <Link to="/" className="exit">
              Exit
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
