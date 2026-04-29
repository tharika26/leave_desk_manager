import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "./Profile.css";

class Profile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        firstName: "",
        lastName: "",
        department: "",
      },
      error: "",
      success: "",
      loading: false,
    };
  }

  componentDidMount() {
    const { user } = this.context;
    if (user) {
      this.setState({
        formData: {
          firstName: user.firstName,
          lastName: user.lastName,
          department: user.department,
        },
      });
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      formData: { ...prevState.formData, [name]: value },
    }));
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    this.setState({ error: "", success: "", loading: true });

    try {
      const response = await axios.put("/api/auth/profile", this.state.formData);
      const { fetchProfile } = this.context;
      await fetchProfile();
      this.setState({ success: "Profile updated successfully!" });
    } catch (error) {
      this.setState({
        error: error.response?.data?.message || "Error updating profile",
      });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { user } = this.context;
    const { formData, error, success, loading } = this.state;

    if (!user) return null;

    return (
      <div className="profile-container">
        <div className="profile-card">
          <h1>My Profile</h1>

          <div className="profile-info">
            <div className="info-group">
              <span className="label">Employee ID:</span>
              <span className="value">{user.employeeId}</span>
            </div>
            <div className="info-group">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="info-group">
              <span className="label">Role:</span>
              <span className="value role-badge">{user.role.toUpperCase()}</span>
            </div>
            <div className="info-group">
              <span className="label">Leave Balance:</span>
              <span className="value">
                {user.leaveBalance.remaining} / {user.leaveBalance.totalDays} days
              </span>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={this.handleSubmit}>
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={this.handleChange}
              >
                <option>IT</option>
                <option>HR</option>
                <option>Finance</option>
                <option>Operations</option>
                <option>Sales</option>
              </select>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
    );
  }
}

Profile.contextType = AuthContext;

export default Profile;
