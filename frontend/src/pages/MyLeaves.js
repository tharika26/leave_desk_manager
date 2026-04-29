import React, { useEffect, useState } from "react";
import axios from "axios";
import LeaveCard from "../components/LeaveCard";
import "./MyLeaves.css";

const MyLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get("/api/leaves/my");
      setLeaves(response.data);
    } catch (error) {
      console.error("Error fetching leaves:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (leaveId) => {
    try {
      await axios.put(`/api/leaves/${leaveId}/cancel`);
      setLeaves(leaves.map((l) => (l._id === leaveId ? { ...l, status: "cancelled" } : l)));
    } catch (error) {
      console.error("Error cancelling leave:", error);
    }
  };

  const filteredLeaves =
    filter === "all" ? leaves : leaves.filter((l) => l.status === filter);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="my-leaves-container">
      <h1>My Leave Applications</h1>

      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={filter === "approved" ? "active" : ""}
          onClick={() => setFilter("approved")}
        >
          Approved
        </button>
        <button
          className={filter === "rejected" ? "active" : ""}
          onClick={() => setFilter("rejected")}
        >
          Rejected
        </button>
      </div>

      {filteredLeaves.length === 0 ? (
        <p className="no-data">No leaves found</p>
      ) : (
        <div className="leaves-list">
          {filteredLeaves.map((leave) => (
            <div key={leave._id}>
              <LeaveCard leave={leave} onApprove={handleCancel} />
              {leave.status === "pending" && (
                <button
                  className="btn-cancel"
                  onClick={() => handleCancel(leave._id)}
                >
                  Cancel Request
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyLeaves;
