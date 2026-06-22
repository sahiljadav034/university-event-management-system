import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/participants.css";

function Participants() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/registrations"
        );

        setRegistrations(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRegistrations();
  }, []);

  return (
    <div className="participants-page">
      <h1>Participants Management</h1>

      <table className="participants-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Event</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {registrations
            .filter((registration) => registration.event)
            .map((registration) => (
              <tr key={registration._id}>
                <td>{registration.user.name}</td>

                <td>{registration.user.email}</td>

                <td>{registration.event.title}</td>

                <td>
                  {new Date(
                    registration.event.date
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Participants;