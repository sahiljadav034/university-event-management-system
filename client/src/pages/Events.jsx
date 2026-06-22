import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";


function Events() {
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



  return (
    <section className="events">
      <h1>Upcoming Events</h1>

      {events.length === 0 ? (
        <p className="empty-message">
          No events available right now.
        </p>
      ) : (
        <div className="event-container">
          {events.map((event) => (
            <EventCard
              key={event._id}
              event={event}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Events;