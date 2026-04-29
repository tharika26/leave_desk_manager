import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [recentLeaves, setRecentLeaves] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentLeaves();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get("/api/leaves/stats/my");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const fetchRecentLeaves = async () => {
    try {
      const response = await axios.get("/api/leaves/my");
      setRecentLeaves(response.data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching leaves:", error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.firstName} 👋</h1>
        <p>Role: {user?.role.toUpperCase()} | Employee ID: {user?.employeeId}</p>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{stats.totalDays}</span>
            <span className="stat-label">Total Days</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.usedDays}</span>
            <span className="stat-label">Used</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.remainingDays}</span>
            <span className="stat-label">Remaining</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.approved}</span>
            <span className="stat-label">Approved</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.rejected}</span>
            <span className="stat-label">Rejected</span>
          </div>
        </div>
      )}

      {recentLeaves.length > 0 && (
        <div className="recent-leaves">
          <h2>Recent Leave Applications</h2>
          <div className="leaves-list">
            {recentLeaves.map((leave) => (
              <div key={leave._id} className="leave-item">
                <span className={`status ${leave.status}`}>{leave.status}</span>
                <span className="type">{leave.leaveType}</span>
                <span className="dates">
                  {new Date(leave.startDate).toLocaleDateString()} to{" "}
                  {new Date(leave.endDate).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
