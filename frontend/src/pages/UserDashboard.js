import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { JWT_ADMIN_SECRET, REACT_APP_API_URL } from "../env";
import UpdateEmployee from "./UpdateEmployee";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [userData, setUserData] = useState(null);
  const [isTransportationModalVisible, setIsTransportationModalVisible] =
    useState(false);
  const [employeeTransportationData, setEmployeeTransportationData] = useState({
    transportationMode: "car",
    beginLocation: "",
    endLocation: "",
    date: "",
    recurring: false,
    employeeId: "",
  });
  const [isProfileModalVisible, setIsProfileModalVisible] = useState(false);
  const [globalTransportationData, setGlobalTransportationData] =
    useState(false);
  const [employeeTransListing, setEmployeeTransListing] = useState();
  const [filterType, setFilterType] = useState("self");

  useEffect(() => {
    const handleFetchRecords = async () => {
      try {
        // Parse user object from localStorage
        const userObj = JSON.parse(localStorage.getItem("userObj"));
        if (!userObj || !userObj._id) {
          console.error("User object not found or invalid in localStorage");
          return;
        }

        // Fetch transportation records
        const response = await fetch(
          `${REACT_APP_API_URL}/employeeTransportations`
        );

        if (!response.ok) {
          throw new Error(`Error fetching records: ${response.statusText}`);
        }

        const records = await response.json();
        // Filter records for the logged-in user
        const filteredRecords = records.data.filter(
          (record) => record?.employeeId === userObj._id
        );

        // Update state with filtered records
        setEmployeeTransListing(filteredRecords);
        setGlobalTransportationData(records?.data);
      } catch (error) {
        console.error(
          "Error in fetching or filtering transportation records:",
          error
        );
        setEmployeeTransListing([]); // Reset data on error
      }
    };

    handleFetchRecords();
  }, []);

  useEffect(() => {
    try {
      if (!filterType) {
        console.error("Invalid filter type provided.");
        return;
      }

      if (filterType === "global") {
        setEmployeeTransListing(globalTransportationData || []);
        console.log("globalTransportationData", globalTransportationData);
      } else {
        setEmployeeTransListing(employeeTransListing || []);
        console.log("employeeTransListing", employeeTransListing);
      }
      setFilterType(filterType);
    } catch (error) {
      console.error("Error in handling transportation records:", error);
    }
  }, [filterType]);

  useEffect(() => {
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

    fetchUserData();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEmployeeTransportationData((prevData) => {
      if (type === "checkbox") {
        return { ...prevData, [name]: checked };
      }
      return { ...prevData, [name]: value };
    });
  };

  const handleEmpTransSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `${REACT_APP_API_URL}/employeeTransportations`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${JWT_ADMIN_SECRET}`,
          },
          body: JSON.stringify(employeeTransportationData),
        }
      );

      if (response.ok) {
        console.log("Transportation record saved!");
        window.location.reload();
      } else {
        throw new Error("Failed to save transportation record?.");
      }
    } catch (error) {
      console.error("Error saving transportation record:", error);
    }
  };

  const handleThemeToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleAddNew = () => {
    const userObj = JSON.parse(localStorage.getItem("userObj")); // Parse the stored JSON object

    if (!userObj) {
      console.error("User object not found in localStorage");
      return;
    }
    setEmployeeTransportationData((prev) => ({
      ...prev,
      beginLocation: userObj?.homeAddress,
      endLocation: userObj?.companyAddress,
      employeeId: userObj?._id,
    }));
    setIsTransportationModalVisible(true);
  };

  const handleProfileUpdate = (updatedData) => {
    localStorage.setItem("userObj", JSON.stringify(updatedData));
    window.location.reload();
  };

  return (
    <div className={`dashboard-container bg-${theme}`}>
      <nav
        className={`navbar navbar-expand-lg navbar-${theme} bg-${theme} mb-4`}
      >
        <div className="container">
          <span className="navbar-brand d-flex align-items-center">
            <i className="fas fa-hand-peace me-2"></i>
            <div>
              <span
                className="d-block"
                style={{ fontSize: "1.2rem", fontWeight: "bold" }}
              >
                Welcome,{" "}
                <span className="text-primary">
                  {userData?.firstName} {userData?.lastName}
                </span>
              </span>
              <span
                className="d-block"
                style={{ fontSize: "0.9rem", fontStyle: "italic" }}
              >
                It's a great day to be productive! ✨
              </span>
            </div>
          </span>
          <div className="container mt-3">
            <div className="row justify-content-between align-items-center">
              <div className="col-auto">
                <button
                  className="btn btn-outline-primary me-2"
                  onClick={() => handleAddNew()}
                >
                  <i className="fas fa-car"></i> Add New
                </button>
                <button
                  className="btn btn-outline-primary me-2"
                  onClick={() => setIsProfileModalVisible(true)}
                >
                  <i className="fas fa-user-edit"></i> Profile
                </button>
              </div>

              <div className="col-auto">
                <button
                  className="btn btn-outline-secondary me-2"
                  onClick={handleThemeToggle}
                >
                  <i
                    className={`fas fa-${theme === "light" ? "moon" : "sun"}`}
                  ></i>{" "}
                  Toggle Theme
                </button>
                <button
                  className="btn btn-outline-primary"
                  onClick={() => navigate("/")}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {isProfileModalVisible && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Update Profile</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setIsProfileModalVisible(false)}
                ></button>
              </div>
              <div className="modal-body">
                <UpdateEmployee
                  userData={userData}
                  isModelVisible={true}
                  onUpdate={(updatedData) => handleProfileUpdate(updatedData)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dropdown for filtering records */}
      <div className="container mt-5">
        <div className="d-flex justify-content-between">
          <h4 className="text-center text-primary mb-4">
            Transportation Records
          </h4>
          <div>
            <select
              className="form-select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="self">Show My Records</option>
              <option value="global">Show All Records (Global)</option>
            </select>
          </div>
        </div>

        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Transportation Mode</th>
              <th scope="col">Begin Address</th>
              <th scope="col">End Address</th>
              <th scope="col">Date</th>
              <th scope="col">Recurring</th>
            </tr>
          </thead>
          <tbody>
            {employeeTransListing?.length > 0 ? (
              employeeTransListing?.map((record, index) => (
                <tr key={record?._id}>
                  <td>{index + 1}</td>
                  <td>{record?.transportationMode}</td>
                  <td>{record?.beginLocation}</td>
                  <td>{record?.endLocation}</td>
                  <td>{new Date(record?.date).toLocaleDateString()}</td>
                  <td>{record?.recurring ? "Yes" : "No"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Transportation Modal */}
      {isTransportationModalVisible && (
        <div
          className="modal fade show"
          tabIndex="-1"
          style={{ display: "block" }}
          aria-labelledby="transportationModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="transportationModalLabel">
                  Add New Transportation Record
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setIsTransportationModalVisible(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleEmpTransSubmit}>
                  <div className="mb-3">
                    <label htmlFor="transportationMode" className="form-label">
                      Transportation Mode
                    </label>
                    <select
                      id="transportationMode"
                      className="form-select"
                      name="transportationMode"
                      value={employeeTransportationData.transportationMode}
                      onChange={handleChange}
                      required
                    >
                      <option value="bike">Bike</option>
                      <option value="walking">Walking</option>
                      <option value="public transport">Public Transport</option>
                      <option value="car">Car</option>
                      <option value="plane">Plane</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="beginLocation" className="form-label">
                      Begin Location
                    </label>
                    <input
                      type="text"
                      id="beginLocation"
                      className="form-control"
                      name="beginLocation"
                      value={employeeTransportationData.beginLocation}
                      disabled
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="endLocation" className="form-label">
                      End Location
                    </label>
                    <input
                      type="text"
                      id="endLocation"
                      className="form-control"
                      name="endLocation"
                      value={employeeTransportationData.endLocation}
                      disabled
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="date" className="form-label">
                      Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      className="form-control"
                      name="date"
                      value={employeeTransportationData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="recurring"
                      name="recurring"
                      checked={employeeTransportationData.recurring}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="recurring">
                      Recurring
                    </label>
                  </div>

                  <div className="d-flex justify-content-end">
                    <button type="submit" className="btn btn-primary">
                      Save Record
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
