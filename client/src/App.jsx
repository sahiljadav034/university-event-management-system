import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar";

import AppRoutes from "./routes/AppRoutes";

function App() {
  const location = useLocation();

  const isAdminRoute =
    location.pathname.startsWith("/admin");

  return (
    <>
      {isAdminRoute ? (
        <AdminNavbar />
      ) : (
        <Navbar />
      )}

      <AppRoutes />
    </>
  );
}

export default App;
