import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/auth.css";


            


function Register() {
   const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange= (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/register",
      formData
    );

    alert(response.data.message);
    console.log(response.data);

  } catch (error) {
    alert(error.response.data.message);
    console.log(error.response.data);
  }
};

  return (
    <div className="auth-container">
      <h2>Create Account</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
        />

        <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
        />

       <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
    </p>
    </div>
  );
}

export default Register;