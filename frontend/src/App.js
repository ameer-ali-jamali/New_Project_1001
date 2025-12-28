import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import Employees from "./pages/Employees";
import Companies from "./pages/Companies";
import Emissions from "./pages/Emissions";
import Registration from "./pages/Registration";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Registration />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/user-dashboard" element={<UserDashboard />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/emissions" element={<Emissions />} />
    </Routes>
  );
};

export default App;
