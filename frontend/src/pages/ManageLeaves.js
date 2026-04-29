import React, { useEffect, useState } from "react";
import axios from "axios";
import LeaveCard from "../components/LeaveCard";
import "./ManageLeaves.css";

class ManageLeaves extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      leaves: [],
      loading: true,
      comments: {},
    };
  }

  componentDidMount() {
    this.fetchPendingLeaves();
  }

  fetchPendingLeaves = async () => {
    try {
      const response = await axios.get("/api/leaves/pending");
      this.setState({ leaves: response.data });
    } catch (error) {
      console.error("Error fetching leaves:", error);
    } finally {
      this.setState({ loading: false });
    }
  };

  handleApprove = async (leaveId) => {
    try {
      const comments = this.state.comments[leaveId] || "";
      await axios.put(`/api/leaves/${leaveId}/approve`, { comments });
      this.setState((prevState) => ({
        leaves: prevState.leaves.filter((l) => l._id !== leaveId),
      }));
    } catch (error) {
      console.error("Error approving leave:", error);
    }
  };

  handleReject = async (leaveId) => {
    try {
      const comments = this.state.comments[leaveId] || "";
      await axios.put(`/api/leaves/${leaveId}/reject`, { comments });
      this.setState((prevState) => ({
        leaves: prevState.leaves.filter((l) => l._id !== leaveId),
      }));
    } catch (error) {
      console.error("Error rejecting leave:", error);
    }
  };

  handleCommentsChange = (leaveId, value) => {
    this.setState((prevState) => ({
      comments: { ...prevState.comments, [leaveId]: value },
    }));
  };

  render() {
    const { leaves, loading, comments } = this.state;

    if (loading) return <div className="loading">Loading...</div>;

    return (
      <div className="manage-leaves-container">
        <h1>Manage Leave Requests</h1>

        {leaves.length === 0 ? (
          <p className="no-pending">No pending leave requests</p>
        ) : (
          <div className="pending-leaves">
            {leaves.map((leave) => (
              <div key={leave._id} className="leave-review">
                <LeaveCard leave={leave} isManager={true} />
                <div className="review-section">
                  <textarea
                    placeholder="Add comments (optional)..."
                    value={comments[leave._id] || ""}
                    onChange={(e) =>
                      this.handleCommentsChange(leave._id, e.target.value)
                    }
                  />
                  <div className="action-buttons">
                    <button
                      className="btn-approve"
                      onClick={() => this.handleApprove(leave._id)}
                    >
                      ✓ Approve
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => this.handleReject(leave._id)}
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default ManageLeaves;
