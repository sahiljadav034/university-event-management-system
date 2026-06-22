import { useEffect, useState } from "react";
import axios from "axios";

function ManageCompletedEvents() {
  const [events, setEvents] = useState([]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this completed event?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/completed-events/${id}`
      );

      setEvents((prev) =>
        prev.filter((event) => event._id !== id)
      );

      alert(
        "Completed event deleted successfully"
      );
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to delete completed event"
      );
    }
  };

   useEffect(() => {
    fetchCompletedEvents();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Manage Completed Events</h1>

      {events.length === 0 ? (
        <p>No completed events found.</p>
      ) : (
        <div className="admin-cards">
          {events.map((event) => (
            <div
              key={event._id}
              className="card"
            >
              <h3>{event.title}</h3>

              <p>
                <strong>Winner:</strong>{" "}
                {event.winner}
              </p>

              <button
                onClick={() =>
                  handleDelete(event._id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageCompletedEvents;
