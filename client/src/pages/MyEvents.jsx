import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/myEvents.css";

function MyEvents() {
  const [registrations, setRegistrations] = useState([]);

  const validRegistrations =
    registrations.filter(
      (registration) => registration.event
    );
  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const user = JSON.parse(
          localStorage.getItem("user")
        );

        if (!user) return;

        const response = await axios.get(
          `http://localhost:5000/api/registrations/user/${user.id}`
        );

        setRegistrations(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchMyEvents();
  }, []);

  const handleCancelRegistration = async (
    registrationId
  ) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/registrations/${registrationId}`
      );

      setRegistrations((prev) =>
        prev.filter(
          (registration) =>
            registration._id !== registrationId
        )
      );

      alert("Registration cancelled successfully");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to cancel registration"
      );
    }
  };

  return (
    <div className="my-events">
      <h1>My Events</h1>

      {validRegistrations.length === 0 ? (
        <p className="empty-message">
          No registered events found. Register for an event to see it here.
        </p>
      ) : (
        <div className="my-events-container">


          {registrations
            .filter((registration) => registration.event)
            .map((registration) => (
              <div
                key={registration._id}
                className="my-event-card"
              >


                <h3>
                  {registration.event.title}
                </h3>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(
                    registration.event.date
                  ).toLocaleDateString()}
                </p>

                <p>
                  <strong>Venue:</strong>{" "}
                  {registration.event.venue}
                </p>

                <p>
                  <strong>Organizer:</strong>{" "}
                  {registration.event.organizer}
                </p>

                <button
                  onClick={() =>
                    handleCancelRegistration(
                      registration._id
                    )
                  }
                >
                  Cancel Registration
                </button>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default MyEvents;