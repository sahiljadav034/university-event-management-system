import { useState } from "react";
import axios from "axios";

function AddEvent() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    organizer: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/events",
        formData
      );

      alert(response.data.message);

      setFormData({
        title: "",
        description: "",
        date: "",
        venue: "",
        organizer: "",
      });

    } catch (error) {
      console.log(error);
      alert("Failed to create event");
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Event (Admin)</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="venue"
          placeholder="Venue"
          value={formData.venue}
          onChange={handleChange}
        />

        <input
          type="text"
          name="organizer"
          placeholder="Organizer"
          value={formData.organizer}
          onChange={handleChange}
        />

        <button type="submit">
          Create Event
        </button>
      </form>
    </div>
  );
}

export default AddEvent;