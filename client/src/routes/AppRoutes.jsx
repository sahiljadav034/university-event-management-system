import AdminRoute from "./AdminRoute";
import ProtectedRoute from "./ProtectedRoute";
import { Routes, Route } from "react-router-dom";

// Student Pages
import Home from "../pages/Home";
import Events from "../pages/Events";
import EventDetails from "../pages/EventDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MyEvents from "../pages/MyEvents";
import CompletedEvents from "../pages/CompletedEvents";

// Admin Pages
import ManageCompletedEvents from "../pages/admin/ManageCompletedEvents";
import Dashboard from "../pages/admin/Dashboard";
import AddEvent from "../pages/admin/AddEvent";
import EditEvent from "../pages/admin/EditEvent";
import Participants from "../pages/admin/Participants";
import ManageEvents from "../pages/admin/ManageEvents";
import AddCompletedEvent from "../pages/admin/AddCompletedEvent";


function AppRoutes() {
  return (
    <Routes>
      {/* Student Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route
        path="/completed-events"
        element={<CompletedEvents />}
      />
      <Route path="/events/:id" element={<EventDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/my-events" element={<MyEvents />} />



      {/* Admin Routes */}

      <Route path="/admin/dashboard" element={
        <AdminRoute>
          <Dashboard />
        </AdminRoute>
      } />

      <Route path="/admin/add-event" element={
        <AdminRoute>
          <AddEvent />
        </AdminRoute>
      } />

      <Route
        path="/admin/add-completed-event"
        element={
          <AdminRoute>
            <AddCompletedEvent />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/manage-completed-events"
        element={
          <AdminRoute>
            <ManageCompletedEvents />
          </AdminRoute>
        }
      />

      <Route path="/admin/edit-event/:id" element={
        <AdminRoute>
          <EditEvent />
        </AdminRoute>
      } />

      <Route path="/admin/participants" element={
        <AdminRoute>
          <Participants />
        </AdminRoute>
      } />

      <Route path="/admin/manage-events" element={
        <ProtectedRoute>
          <ManageEvents />
        </ProtectedRoute>
      } />

    </Routes>

  );
}

export default AppRoutes;