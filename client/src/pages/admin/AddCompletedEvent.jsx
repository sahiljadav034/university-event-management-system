import { useState } from "react";
import axios from "axios";

function AddCompletedEvent() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image: "",
        winnerName: "",
        participantsCount: "",
        eventType: "",
        date: "",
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
            await axios.post(
                "http://localhost:5000/api/completed-events",
                formData
            );

            alert(
                "Completed Event Added Successfully"
            );

            setFormData({
                title: "",
                description: "",
                image: "",
                winnerName: "",
                participantsCount: "",
                eventType: "",
                date: "",
            });
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to add completed event"
            );
        }
    };

    return (
        <div className="form-container">
            <h1>Add Completed Event</h1>

            <form onSubmit={handleSubmit}>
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
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    value={formData.image}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="winnerName"
                    placeholder="Winner Name / Team Name"
                    value={formData.winnerName}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="participantsCount"
                    placeholder="Number of Participants"
                    value={formData.participantsCount}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="eventType"
                    placeholder="Event Type (Hackathon, Quiz, Sports...)"
                    value={formData.eventType}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                />

                <button type="submit">
                    Add Completed Event
                </button>
            </form>
        </div>
    );
}

export default AddCompletedEvent;