import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

class Navbar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      menuOpen: false,
    };
  }

  toggleMenu = () => {
    this.setState((prevState) => ({ menuOpen: !prevState.menuOpen }));
  };

  closeMenu = () => {
    this.setState({ menuOpen: false });
  };

  render() {
    const { user, logout } = this.context;

    if (!user) return null;

    return (
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/dashboard" className="nav-logo">
            📋 LeaveDeskManager
          </Link>

          <div className={`nav-menu ${this.state.menuOpen ? "active" : ""}`}>
            <Link to="/dashboard" className="nav-link" onClick={this.closeMenu}>
              Dashboard
            </Link>

            {user.role === "employee" && (
              <>
                <Link to="/apply-leave" className="nav-link" onClick={this.closeMenu}>
                  Apply Leave
                </Link>
                <Link to="/my-leaves" className="nav-link" onClick={this.closeMenu}>
                  My Leaves
                </Link>
              </>
            )}

            {(user.role === "manager" || user.role === "admin") && (
              <>
                <Link to="/manage-leaves" className="nav-link" onClick={this.closeMenu}>
                  Manage Leaves
                </Link>
                <Link to="/employees" className="nav-link" onClick={this.closeMenu}>
                  Employees
                </Link>
              </>
            )}

            <Link to="/profile" className="nav-link" onClick={this.closeMenu}>
              Profile
            </Link>

            <button
              className="nav-link logout-btn"
              onClick={() => {
                logout();
                this.closeMenu();
              }}
            >
              Logout
            </button>
          </div>

          <div className="hamburger" onClick={this.toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>
    );
  }
}

Navbar.contextType = AuthContext;

export default Navbar;
