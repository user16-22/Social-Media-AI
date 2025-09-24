import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";


export default function Header() {
  return (
    <header className="header-gradient py-3 px-4 mb-4">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="logo-link d-flex align-items-center">
                <img
                    src="/medialogo.png" // replace with your logo
                    alt="AI Content Studio"
                    className="logo"
                />
            </Link>
        <nav>
          <Link to="/generate" className="btn  me-2 nav-btn">
            Generate Posts
          </Link>
          <Link to="/drafts" className="btn  nav-btn">
            Saved Drafts
          </Link>
        </nav>
      </div>
    </header>
  );
}
