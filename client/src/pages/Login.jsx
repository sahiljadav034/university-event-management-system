import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/auth.css";

function Login() {
    const [formData, setFormData] = useState({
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
      "http://localhost:5000/api/auth/login",
      formData
    );

    localStorage.setItem(
  "token",
  response.data.token
);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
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
      <h2>Login</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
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
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
        />

        <button type="submit">
          Login
        </button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
    </p>
    </div>
  );
}

export default Login;