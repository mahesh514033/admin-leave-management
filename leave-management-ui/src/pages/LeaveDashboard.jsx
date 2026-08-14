import { Link } from "react-router-dom";

function LeaveDashboard() {
  return (
    <div>

      <h1>WORKFORCE LEAVE PORTAL</h1>

      <div className="leave-tabs">

        <Link to="/settings">
          <button>Leave Settings</button>
        </Link>

        <Link to="/recall">
          <button>Leave Recall</button>
        </Link>

        <Link to="/history">
          <button>Leave History</button>
        </Link>

      </div>

      <div className="banner">
        <h2>Manage ALL Leave Applications</h2>

        <p>
          A relaxed employee is a performing employee.
        </p>
      </div>

    </div>
  );
}

export default LeaveDashboard;