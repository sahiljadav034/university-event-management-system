import { Link, useNavigate } from "react-router-dom";

function AdminNavbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav>
            <h2>Admin Panel</h2>

            <ul>
                <li>
                    <Link to="/admin/dashboard">
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link to="/admin/add-event">
                        Create Event
                    </Link>
                </li>

                <li>
                    <Link to="/admin/manage-events">
                        Manage Events
                    </Link>
                </li>

                <li>
                    <Link to="/admin/add-completed-event">
                        Add Completed Event
                    </Link>
                </li>

                <li>
                    <Link to="/admin/participants">
                        Participants
                    </Link>
                </li>

                <li>
                    <button
                        className="nav-logout"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default AdminNavbar;