import { useNavigate } from "react-router-dom";


function Home() {
  const navigate = useNavigate();

  function handleExplore() {
    navigate("/events");
  }

  return (
    <section className="home">
      <div className="hero">
        <h1>University Event Management System</h1>

        <p>
          Discover, register, and manage university events easily.
        </p>

        <button onClick={handleExplore}>
          Explore Events
        </button>
      </div>
    </section>
  );
}

export default Home;