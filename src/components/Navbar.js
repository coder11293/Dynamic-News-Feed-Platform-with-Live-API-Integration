import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Navbar extends Component {
  // Move the function outside of the JSX part
  getCurrentDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  render() {
    return (
      <>
        <nav
          className="navbar navbar-expand-lg navbar-dark bg-danger fixed-top custom-font"
          style={{ fontSize: "1rem" }} // Keep other styles here if needed
        >
          <div className="container-fluid">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/business">
                    Business
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/entertainment">
                    Entertainment
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/health">
                    Health
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/science">
                    Science
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/sports">
                    Sports
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" to="/technology">
                    Technology
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Header */}
        <div
          className="container-fluid bg-danger text-center py-2 mt-5 border-bottom custom-font"
          style={{ marginTop: "80px" }} // Keep other styles here if needed
        >
          <div className="row d-flex align-items-center">
            <div className="col-12 col-md-4 text-start mb-2 mb-md-0">
              <span className="text-white">{this.getCurrentDate()}</span>
            </div>
            <div className="col-12 col-md-4 mb-2 mb-md-0">
              <h1
                className="m-0"
                style={{ fontSize: "2.5rem", color: "white" }}
              >
                The NewsWave
              </h1>
            </div>
            <div className="col-12 col-md-4 text-end mb-2 mb-md-0">
              <span className="text-white me-3">Temperature</span>
              <span className="text-white">26°C</span>
            </div>
          </div>
        </div>
      </>
    );
  }
}
