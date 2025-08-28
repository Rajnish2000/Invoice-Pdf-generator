import { Routes, Route, useLocation } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Header from "@/components/header";

const InvoiceRoutes = () => {
  const location = useLocation();
  return (
    <>
      <Header pathname={location.pathname} />
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
};

export default InvoiceRoutes;
