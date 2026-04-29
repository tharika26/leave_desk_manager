import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "./Form.css";

class ApplyLeave extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        leaveType: "sick",
        startDate: "",
        endDate: "",
        reason: "",
      },
      error: "",
      success: "",
      loading: false,
    };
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
      const response = await axios.post("/api/leaves/apply", this.state.formData);
      this.setState({
        success: "Leave application submitted successfully!",
        formData: { leaveType: "sick", startDate: "", endDate: "", reason: "" },
      });
      setTimeout(() => this.props.navigate("/my-leaves"), 2000);
    } catch (error) {
      this.setState({
        error: error.response?.data?.message || "Error applying for leave",
      });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { formData, error, success, loading } = this.state;

    return (
      <div className="form-container">
        <div className="form-card">
          <h1>Apply for Leave</h1>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <form onSubmit={this.handleSubmit}>
            <div className="form-group">
              <label>Leave Type</label>
              <select
                name="leaveType"
                value={formData.leaveType}
                onChange={this.handleChange}
              >
                <option value="sick">Sick Leave</option>
                <option value="vacation">Vacation</option>
                <option value="personal">Personal</option>
                <option value="maternity">Maternity</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={this.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Reason</label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={this.handleChange}
                rows="5"
                placeholder="Provide reason for leave..."
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default (props) => {
  const navigate = useNavigate();
  return <ApplyLeave {...props} navigate={navigate} />;
};
