import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <h2>{event.title}</h2>

      <p>
        <strong>Date:</strong>{" "}
        {new Date(event.date).toLocaleDateString()}
      </p>

      <p>
        <strong>Venue:</strong> {event.venue}
      </p>

      <p>{event.description}</p>

      <Link to={`/events/${event._id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default EventCard;