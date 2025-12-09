import "../../css/componets/home/main.css";
import { Link } from "react-router-dom";

export default function Main() {
  return (
    <>
      <div className="main-section">
        <h1>Accident Report</h1>
        <p>
          A comprehensive platform that allows anyone to instantly report road
          accidents, share real-time information with authorities and emergency
          services, and help improve road safety for everyone by enabling faster
          response, better awareness, and community-driven reporting.
        </p>
        <div className="button-section">
          <button>
            <Link to="/report">Report an Incident</Link>
          </button>
          <button className="check">
            <Link to="/list">Check incident</Link>
          </button>
        </div>
      </div>
    </>
  );
}
