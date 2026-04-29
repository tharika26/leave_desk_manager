import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Employees.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [balanceEdit, setBalanceEdit] = useState({});
  const [expandedEmployee, setExpandedEmployee] = useState(null);
  const [employeeLeaves, setEmployeeLeaves] = useState({});
  const [leavesLoading, setLeavesLoading] = useState({});
  const [viewMode, setViewMode] = useState("cards"); // "cards" or "table"

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("/api/users/");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployeeLeaves = async (employeeId) => {
    setLeavesLoading((prev) => ({ ...prev, [employeeId]: true }));
    try {
      const response = await axios.get(`/api/leaves/employee/${employeeId}`);
      setEmployeeLeaves((prev) => ({ ...prev, [employeeId]: response.data }));
    } catch (error) {
      console.error("Error fetching employee leaves:", error);
      setEmployeeLeaves((prev) => ({ ...prev, [employeeId]: [] }));
    } finally {
      setLeavesLoading((prev) => ({ ...prev, [employeeId]: false }));
    }
  };

  const handleExpandEmployee = (employeeId) => {
    if (expandedEmployee === employeeId) {
      setExpandedEmployee(null);
    } else {
      setExpandedEmployee(employeeId);
      if (!employeeLeaves[employeeId]) {
        fetchEmployeeLeaves(employeeId);
      }
    }
  };

  const handleUpdateBalance = async (userId, totalDays) => {
    try {
      await axios.put(`/api/users/${userId}/balance`, { totalDays });
      setEditingId(null);
      setBalanceEdit({});
      fetchEmployees();
    } catch (error) {
      console.error("Error updating balance:", error);
    }
  };

  const handleDeleteEmployee = async (userId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await axios.delete(`/api/users/${userId}`);
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="employees-container">
      <div className="employees-header">
        <div>
          <h1>Manage Employees & Leave Details</h1>
          <p className="page-sub">Total Employees: {employees.length}</p>
        </div>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === "cards" ? "active" : ""}`}
            onClick={() => setViewMode("cards")}
          >
            📋 Cards
          </button>
          <button
            className={`toggle-btn ${viewMode === "table" ? "active" : ""}`}
            onClick={() => setViewMode("table")}
          >
            📊 Table
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="employees-grid">
          {employees.map((employee) => (
            <div key={employee._id} className="employee-card">
              <div className="card-header">
                <div className="employee-avatar">
                  {employee.firstName[0]}{employee.lastName[0]}
                </div>
                <div className="employee-title">
                  <h2>{employee.firstName} {employee.lastName}</h2>
                  <span className={`role-badge ${employee.role}`}>{employee.role}</span>
                </div>
              </div>

              <div className="card-body">
                <div className="info-grid">
                  <div className="info-item">
                    <label>Employee ID</label>
                    <p>{employee.employeeId}</p>
                  </div>
                  <div className="info-item">
                    <label>Email</label>
                    <p>{employee.email}</p>
                  </div>
                  <div className="info-item">
                    <label>Department</label>
                    <p>{employee.department}</p>
                  </div>
                  <div className="info-item">
                    <label>Status</label>
                    <p className="status-active">Active</p>
                  </div>
                </div>

                <div className="leave-stats">
                  <div className="stat-box total">
                    <span className="stat-value">{employee.leaveBalance.totalDays}</span>
                    <span className="stat-label">Total Days</span>
                  </div>
                  <div className="stat-box used">
                    <span className="stat-value">{employee.leaveBalance.used}</span>
                    <span className="stat-label">Used</span>
                  </div>
                  <div className="stat-box remaining">
                    <span className="stat-value">{employee.leaveBalance.totalDays - employee.leaveBalance.used}</span>
                    <span className="stat-label">Remaining</span>
                  </div>
                </div>

                {editingId === employee._id ? (
                  <div className="edit-section">
                    <label>Update Total Days</label>
                    <input
                      type="number"
                      value={balanceEdit.totalDays || employee.leaveBalance.totalDays}
                      onChange={(e) =>
                        setBalanceEdit({
                          ...balanceEdit,
                          totalDays: parseInt(e.target.value),
                        })
                      }
                    />
                    <div className="edit-buttons">
                      <button
                        className="btn-save"
                        onClick={() =>
                          handleUpdateBalance(employee._id, balanceEdit.totalDays)
                        }
                      >
                        Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="card-actions">
                    <button
                      className={`btn-view ${expandedEmployee === employee._id ? "active" : ""}`}
                      onClick={() => handleExpandEmployee(employee._id)}
                    >
                      {expandedEmployee === employee._id ? "▼" : "▶"} View Leaves
                    </button>
                    <button
                      className="btn-edit"
                      onClick={() => setEditingId(employee._id)}
                    >
                      Edit Balance
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteEmployee(employee._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {expandedEmployee === employee._id && (
                <div className="card-leaves">
                  <h3>Leave History</h3>
                  {leavesLoading[employee._id] ? (
                    <p className="loading-text">Loading leaves...</p>
                  ) : employeeLeaves[employee._id] && employeeLeaves[employee._id].length > 0 ? (
                    <div className="leaves-list">
                      {employeeLeaves[employee._id].map((leave) => (
                        <div key={leave._id} className="leave-item">
                          <div className="leave-left">
                            <span className={`leave-type-badge ${leave.leaveType}`}>
                              {leave.leaveType}
                            </span>
                            <div className="leave-dates">
                              <p>{new Date(leave.startDate).toLocaleDateString()} → {new Date(leave.endDate).toLocaleDateString()}</p>
                              <small>{leave.totalDays} days • {leave.reason}</small>
                            </div>
                          </div>
                          <div className="leave-right">
                            <span className={`status-badge ${leave.status}`}>
                              {leave.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-leaves">No leave records found</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="employees-table">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Total Days</th>
                <th>Used</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <React.Fragment key={employee._id}>
                  <tr>
                    <td>{employee.employeeId}</td>
                    <td>
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>
                      <span className={`role-badge ${employee.role}`}>
                        {employee.role}
                      </span>
                    </td>
                    <td>
                      {editingId === employee._id ? (
                        <input
                          type="number"
                          value={balanceEdit.totalDays || employee.leaveBalance.totalDays}
                          onChange={(e) =>
                            setBalanceEdit({
                              ...balanceEdit,
                              totalDays: parseInt(e.target.value),
                            })
                          }
                        />
                      ) : (
                        employee.leaveBalance.totalDays
                      )}
                    </td>
                    <td>{employee.leaveBalance.used}</td>
                    <td>
                      {editingId === employee._id ? (
                        <>
                          <button
                            className="btn-save"
                            onClick={() =>
                              handleUpdateBalance(
                                employee._id,
                                balanceEdit.totalDays
                              )
                            }
                          >
                            Save
                          </button>
                          <button
                            className="btn-cancel"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className={`btn-view ${expandedEmployee === employee._id ? 'active' : ''}`}
                            onClick={() => handleExpandEmployee(employee._id)}
                            title="View leave details"
                          >
                            {expandedEmployee === employee._id ? '▼' : '▶'} Leaves
                          </button>
                          <button
                            className="btn-edit"
                            onClick={() => setEditingId(employee._id)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteEmployee(employee._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                  {expandedEmployee === employee._id && (
                    <tr className="expanded-row">
                      <td colSpan="8">
                        <div className="leave-details">
                          <h3>Leave History for {employee.firstName} {employee.lastName}</h3>
                          {leavesLoading[employee._id] ? (
                            <p className="loading-text">Loading leaves...</p>
                          ) : employeeLeaves[employee._id] && employeeLeaves[employee._id].length > 0 ? (
                            <table className="leaves-table">
                              <thead>
                                <tr>
                                  <th>Leave Type</th>
                                  <th>Start Date</th>
                                  <th>End Date</th>
                                  <th>Days</th>
                                  <th>Reason</th>
                                  <th>Status</th>
                                  <th>Comments</th>
                                </tr>
                              </thead>
                              <tbody>
                                {employeeLeaves[employee._id].map((leave) => (
                                  <tr key={leave._id}>
                                    <td>
                                      <span className={`leave-type-badge ${leave.leaveType}`}>
                                        {leave.leaveType}
                                      </span>
                                    </td>
                                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                                    <td>{leave.totalDays}</td>
                                    <td>{leave.reason}</td>
                                    <td>
                                      <span className={`status-badge ${leave.status}`}>
                                        {leave.status}
                                      </span>
                                    </td>
                                    <td>{leave.reviewComments || '-'}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          ) : (
                            <p className="no-leaves">No leave records found</p>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Employees;
