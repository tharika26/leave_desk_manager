import React from "react";
import "./LeaveCard.css";

const LeaveCard = ({ leave, onApprove, onReject, isManager }) => {
  const formatDate = (date) => new Date(date).toLocaleDateString();

  return (
    <div className="leave-card">
      <div className="leave-header">
        <span className={`leave-status ${leave.status}`}>{leave.status.toUpperCase()}</span>
        <span className="leave-type">{leave.leaveType}</span>
      </div>
      <div className="leave-body">
        <p>
          <strong>Dates:</strong> {formatDate(leave.startDate)} to {formatDate(leave.endDate)}
        </p>
        <p>
          <strong>Days:</strong> {leave.totalDays}
        </p>
        <p>
          <strong>Reason:</strong> {leave.reason}
        </p>
        {leave.reviewComments && (
          <p>
            <strong>Comments:</strong> {leave.reviewComments}
          </p>
        )}
      </div>
      {isManager && leave.status === "pending" && onApprove && onReject && (
        <div className="leave-actions">
          <button className="btn btn-approve" onClick={() => onApprove(leave._id)}>
            ✓ Approve
          </button>
          <button className="btn btn-reject" onClick={() => onReject(leave._id)}>
            ✗ Reject
          </button>
        </div>
      )}
    </div>
  );
};

export default LeaveCard;
