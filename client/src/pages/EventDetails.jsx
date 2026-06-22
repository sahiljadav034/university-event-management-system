import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/events/${id}`
        );

        setEvent(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) {
    return <h1>Loading...</h1>;
  }

  const handleRegister = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) {
        alert("Please login first");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/registrations",
        {
          userId: user.id,
          eventId: event._id,
        }
      );

      alert("Registered successfully!");
window.location.href = "/my-events";
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  return (
    <section className="event-details">
      <h1>{event.title}</h1>

      <div className="details-card">
        <p>
          <strong>Date:</strong>{" "}
          {new Date(event.date).toLocaleDateString()}
        </p>

        <p>
          <strong>Venue:</strong> {event.venue}
        </p>

        <p>
          <strong>Organizer:</strong> {event.organizer}
        </p>

        <p>
          <strong>Description:</strong> {event.description}
        </p>

        <button onClick={handleRegister}>
          Register Now
        </button>
      </div>
    </section>
  );
}

export default EventDetails;