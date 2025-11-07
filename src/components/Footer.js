import React, { Component } from 'react';
import { Link } from 'react-router-dom';

export default class Footer extends Component {
  render() {
    return (
      <>
        <footer className="text-center text-white bg-danger" style={{ width: "100%" }}>
          {/* Grid container */}
          <div className="container">
            {/* Section: Links */}
            <section className="mt-5">
              {/* Grid row */}
              <div className="row text-center d-flex justify-content-center pt-5">
                {/* Grid column */}
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/" className="text-white custom-font"> {/* Added custom-font class here */}
                      Home
                    </Link>
                  </h6>
                </div>
                {/* Grid column */}
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/business" className="text-white custom-font"> {/* Added custom-font class here */}
                      Business
                    </Link>
                  </h6>
                </div>
                {/* Grid column */}
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/health" className="text-white custom-font"> {/* Added custom-font class here */}
                      Health
                    </Link>
                  </h6>
                </div>
                {/* Grid column */}
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/science" className="text-white custom-font"> {/* Added custom-font class here */}
                      Science
                    </Link>
                  </h6>
                </div>
                {/* Grid column */}
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/sports" className="text-white custom-font"> {/* Added custom-font class here */}
                      Sports
                    </Link>
                  </h6>
                </div>
                <div className="col-lg-2 col-md-4 col-6 mb-4">
                  <h6 className="text-uppercase font-weight-bold custom-font">
                    <Link to="/technology" className="text-white custom-font"> {/* Added custom-font class here */}
                      Technology
                    </Link>
                  </h6>
                </div>
                {/* Grid column */}
              </div>
              {/* Grid row */}
            </section>
            {/* Section: Links */}
            <hr className="my-5" />
            {/* Section: Text */}
            <section className="mb-5">
              <div className="row d-flex justify-content-center">
                <div className="col-lg-8">
                  <p className="custom-font"> {/* Added custom-font class here */}
                    Stay informed with the latest headlines and breaking news from around the world. Our team is dedicated to delivering accurate and timely news updates. Follow us on social media for real-time alerts and special features.
                  </p>
                </div>
              </div>
            </section>
            {/* Section: Text */}
            {/* Section: Social */}
            <section className="text-center mb-5">
              <a href="#!" className="text-white me-4">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#!" className="text-white me-4">
                <i className="fab fa-twitter" />
              </a>
              <a href="#!" className="text-white me-4">
                <i className="fab fa-google" />
              </a>
              <a href="#!" className="text-white me-4">
                <i className="fab fa-instagram" />
              </a>
              <a href="#!" className="text-white me-4">
                <i className="fab fa-linkedin" />
              </a>
              <a href="#!" className="text-white me-4">
                <i className="fab fa-github" />
              </a>
            </section>
            {/* Section: Social */}
          </div>
          {/* Grid container */}
          {/* Copyright */}
          <div className="text-center p-3 custom-font" style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}>
            © {new Date().getFullYear()} Copyright:
            <Link className="text-white custom-font" to="/"> {/* Added custom-font class here */}
              The Newswave
            </Link>
          </div>
          {/* Copyright */}
        </footer>
        {/* End of Footer */}
      </>
    );
  }
}
