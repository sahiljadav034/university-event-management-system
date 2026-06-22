import { Link } from "react-router-dom";
import "../../styles/admin.css";

function Dashboard() {

  return (
    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      <div className="dashboard-intro">
        <h2>Welcome to University Event Management System</h2>

        <p>
          Manage university events, registrations, and participants
          from one central dashboard.
        </p>

        <ul>
          <li>Create new events</li>
          <li>Edit existing events</li>
          <li>Delete events</li>
          <li>View registered participants</li>
          <li>Monitor event registrations</li>
        </ul>
      </div>



      <div className="admin-cards">

        <div className="card">
          <h3>Create Event</h3>
          <p>Add new university events</p>
          <Link to="/admin/add-event">
            <button>Go</button>
          </Link>
        </div>

        <div className="card">
          <h3>Manage Events</h3>
          <p>Edit or delete existing events</p>
          <Link to="/admin/manage-events">
            <button>Go</button>
          </Link>
        </div>



        <div className="card">
          <h3>Manage Completed Events</h3>

          <p>
            View and delete completed events
          </p>

          <Link to="/admin/manage-completed-events">
            <button>Go</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;