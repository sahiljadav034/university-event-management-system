import "../../styles/editEvent.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";


function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    organizer: "",
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/events/${id}`
        );

        setEventData({
          ...response.data,
          date: response.data.date.split("T")[0],
        });

      } catch (error) {
        console.log(error);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.put(
      `http://localhost:5000/api/events/${id}`,
      eventData
    );

    alert("Event updated successfully");
    navigate("/admin/manage-events");

  } catch (error) {
    console.log(error);
    alert("Failed to update event");
  }
};

  return (
    <div className="form-container">
      <h1>Edit Event</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={eventData.title}
          onChange={handleChange}
          placeholder="Event Title"
        />

        <textarea
          name="description"
          value={eventData.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <input
          type="date"
          name="date"
          value={eventData.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="venue"
          value={eventData.venue}
          onChange={handleChange}
          placeholder="Venue"
        />

        <input
          type="text"
          name="organizer"
          value={eventData.organizer}
          onChange={handleChange}
          placeholder="Organizer"
        />

        <button type="submit">
          Update Event
        </button>
      </form>
    </div>
  );
}

export default EditEvent;