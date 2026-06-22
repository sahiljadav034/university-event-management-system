import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/manageEvents.css";

function ManageEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/events"
        );

        setEvents(response.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchEvents();
  }, []);


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) {
      return;
    }
    try {
      await axios.delete(
        `http://localhost:5000/api/events/${id}`
      );

      setEvents((prevEvents) =>
        prevEvents.filter((event) => event._id !== id)
      );

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="manage-events">
      <h1>Manage Events</h1>

      <div className="event-list">
        {events.map((event) => (
          <div className="event-item" key={event._id}>
            <h3>{event.title}</h3>

            <p>
              <strong>Venue:</strong> {event.venue}
            </p>

            <p>
              <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
            </p>

            <div className="action-buttons">
              <Link to={`/admin/edit-event/${event._id}`}>
                <button>
                  Edit
                </button>
              </Link>

              <button  className="delete-btn" onClick={() => handleDelete(event._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageEvents;