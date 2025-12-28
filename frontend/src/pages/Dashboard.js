import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { REACT_APP_API_URL } from "../env";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [userData, setUserData] = useState(null);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [companyCount, setCompanyCount] = useState(0);
  const [emissionsCount, setEmissionsCount] = useState(0);

  useEffect(() => {
    document.body.className = `${theme}-theme`;

    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userObj = JSON.parse(localStorage.getItem("userObj"));
        if (token && userObj) {
          setUserData(userObj);
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };

    const fetchStats = async () => {
      const token = localStorage.getItem("token");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      // Helper function to fetch data
      const fetchData = async (url, errorMessage) => {
        try {
          const response = await fetch(url, { method: "GET", headers });
          if (!response.ok) {
            throw new Error(errorMessage);
          }
          return response.json();
        } catch (error) {
          console.error(errorMessage, error);
          return null;
        }
      };

      try {
        const [employeeData, companyData, emissionsData] = await Promise.all([
          fetchData(
            `${REACT_APP_API_URL}/employees`,
            "Failed to fetch employee count"
          ),
          fetchData(
            `${REACT_APP_API_URL}/companies`,
            "Failed to fetch company count"
          ),
          fetchData(
            `${REACT_APP_API_URL}/emissions`,
            "Failed to fetch emissions count"
          ),
        ]);

        // Update state with fetched data
        setEmployeeCount(employeeData?.length || 0);
        setCompanyCount(companyData?.length || 0);
        setEmissionsCount(emissionsData?.length || 0);
      } catch (error) {
        console.error("Error fetching stats", error);
      }
    };

    fetchUserData();
    fetchStats();
  }, [navigate, theme]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userObj");
    localStorage.clear();
    navigate("/");
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.className = `${newTheme}-theme`;
  };
  return (
    <div className={`dashboard-container bg-${theme}`}>
      <nav
        className={`navbar navbar-expand-lg navbar-${theme} bg-${theme} mb-4`}
      >
        <div className="container">
          <div className="container">
            <span className="navbar-brand d-flex align-items-center">
              <i className="fas fa-hand-peace me-2"></i>
              <div>
                <span
                  className="d-block"
                  style={{ fontSize: "1.2rem", fontWeight: "bold" }}
                >
                  Welcome,{" "}
                  <span className="text-primary">{userData?.username}</span>
                </span>
                <span
                  className="d-block"
                  style={{ fontSize: "0.9rem", fontStyle: "italic" }}
                >
                  It's a great day to be productive! ✨
                </span>
              </div>
            </span>
          </div>
          <div className="d-flex">
            {/* Theme toggle button with icons */}
            <button
              className="btn btn-outline-primary me-2"
              onClick={toggleTheme}
            >
              {theme === "light" ? (
                <i className="fas fa-moon"></i> // Moon icon for Dark Mode
              ) : (
                <i className="fas fa-sun"></i> // Sun icon for Light Mode
              )}
            </button>
            <button className="btn btn-outline-primary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container text-center">
        {/* Dashboard stats */}
        <div className="row g-4">
          {/* Employees Card */}
          <div className="col-md-4">
            <div
              className={`card shadow-lg h-100 bg-${theme} text-${
                theme === "light" ? "dark" : "light"
              } rounded-3`}
            >
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-users fa-2x me-3"></i>
                <h4 className="card-title mb-0">Employees</h4>
              </div>
              <div className="card-body text-center">
                <div className="display-4 font-weight-bold mt-2">
                  {employeeCount}
                </div>
                <p className="card-text mt-2">
                  <span className="text-muted">Employees</span>
                </p>
              </div>
              <div className="card-footer text-center">
                <button
                  className="btn btn-info w-100 rounded-pill shadow-sm"
                  onClick={() => navigate("/employees")}
                >
                  Manage Employees
                </button>
              </div>
            </div>
          </div>

          {/* Companies Card */}
          <div className="col-md-4">
            <div
              className={`card shadow-lg h-100 bg-${theme} text-${
                theme === "light" ? "dark" : "light"
              } rounded-3`}
            >
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-users fa-2x me-3"></i>
                <h4 className="card-title mb-0">Companies</h4>
              </div>
              <div className="card-body text-center">
                <div className="display-4 font-weight-bold mt-2">
                  {companyCount}
                </div>
                <p className="card-text mt-2">
                  <span className="text-muted">Companies</span>
                </p>
              </div>
              <div className="card-footer text-center">
                <button
                  className="btn btn-info w-100"
                  onClick={() => navigate("/companies")}
                >
                  Manage Companies
                </button>
              </div>
            </div>
          </div>

          {/* Emission Records Card */}
          <div className="col-md-4">
            <div
              className={`card shadow-lg h-100 bg-${theme} text-${
                theme === "light" ? "dark" : "light"
              } rounded-3`}
            >
              <div className="card-header d-flex align-items-center">
                <i className="fas fa-chart-line fa-2x me-3"></i>
                <h4 className="card-title mb-0">Emission Records</h4>
              </div>
              <div className="card-body text-center">
                <div className="display-4 font-weight-bold mt-2">
                  {emissionsCount}
                </div>
                <p className="card-text mt-2">
                  <span className="text-muted">Emissions</span>
                </p>
              </div>
              <div className="card-footer text-center">
                <button
                  className="btn btn-info w-100"
                  onClick={() => navigate("/emissions")}
                >
                  View Emission Records
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
