import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/completedEvents.css";

function CompletedEvents() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const fetchCompletedEvents = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/completed-events"
                );

                setEvents(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchCompletedEvents();
    }, []);

    return (
        <div className="completed-events">
            <h1>Completed Events</h1>

            <div className="completed-events-container">
                {events.map((event) => (
                    <div
                        key={event._id}
                        className="completed-event-card"
                    >
                        <img
                            src={event.image}
                            alt={event.title}
                        />

                        <div className="card-content">
                            <h2>{event.title}</h2>

                            <p>
                                📌 Type: {event.eventType}
                            </p>

                            <p>
                                👥 Participants:
                                {" "}
                                {event.participantsCount}
                            </p>

                            <p>
                                🏆 Winner:
                                {" "}
                                {event.winnerName}
                            </p>

                            <p>
                                📅 Date:
                                {" "}
                                {new Date(
                                    event.date
                                ).toLocaleDateString()}
                            </p>

                            <p>
                                {event.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CompletedEvents;