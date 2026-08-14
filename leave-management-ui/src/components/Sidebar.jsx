import { Link } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaHistory,
  FaCalendarAlt
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        <h2>WORKFORCE</h2>
      </div>

      <div className="profile">
        https://i.pravatar.cc/100

        <h3>Aman Admin</h3>
        <p>Administrator</p>
      </div>

      <ul className="menu">

        <Link to="/">
          <li>
            <FaHome />
            Dashboard
          </li>
        </Link>

        <Link to="/settings">
          <li className="active-menu">
            <FaBook />
            Leave Management
          </li>
        </Link>

        <Link to="/recall">
          <li>
            <FaCalendarAlt />
            Leave Recall
          </li>
        </Link>

        <Link to="/history">
          <li>
            <FaHistory />
            Leave History
          </li>
        </Link>

      </ul>

      <button className="logout">
        Logout
      </button>

    </div>
  );
}

export default Sidebar;