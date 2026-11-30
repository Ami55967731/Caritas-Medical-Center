import { Route, Routes } from "react-router-dom";
import RequireStudentLogin from "./auth/RequireStudentLogin";
import RequireStaffLogin from "./auth/RequireStaffLogin";
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Placeholder from "./pages/Placeholder";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Contact from "./pages/public/Contact";
import Registration from "./pages/public/Registration";
import Login from "./pages/public/Login";
import ForgotPassword from "./pages/public/ForgotPassword";
import StudentDashboard from "./pages/student/Dashboard";
import Appointments from "./pages/student/Appointments";
import Records from "./pages/student/Records";
import Profile from "./pages/student/Profile";
import StaffDashboard from "./pages/staff/Dashboard";
import Files from "./pages/staff/Files";
import RecordVisit from "./pages/staff/RecordVisit";
import Queue from "./pages/staff/Queue";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="register" element={<Registration />} />
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>

      <Route path="student" element={<DashboardLayout area="student" />}>
        <Route index element={<StudentDashboard />} />
        <Route
          path="records"
          element={
            <RequireStudentLogin>
              <Records />
            </RequireStudentLogin>
          }
        />
        <Route
          path="appointments"
          element={
            <RequireStudentLogin>
              <Appointments />
            </RequireStudentLogin>
          }
        />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route
        path="staff"
        element={
          <RequireStaffLogin>
            <DashboardLayout area="staff" />
          </RequireStaffLogin>
        }
      >
        <Route index element={<StaffDashboard />} />
        <Route path="files" element={<Files />} />
        <Route path="record-visit" element={<RecordVisit />} />
        <Route path="queue" element={<Queue />} />
      </Route>
    </Routes>
  );
}
