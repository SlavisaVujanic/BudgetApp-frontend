import { useContext } from "react";
import { Link } from "react-router-dom";
import { logout } from "../utils/logout";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { role } = useContext(AuthContext); 

 return (
  <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div className="container-fluid px-4">
     
      <Link className="navbar-brand fw-bold fs-4 text-white" to="/">
        <i className="bi bi-graph-up me-2"></i>
        Finance Tracker
      </Link>

      <button 
        className="navbar-toggler border-0" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav"
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <div className="navbar-nav me-auto">
          <div className="d-lg-flex flex-lg-row flex-column gap-lg-2">
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/">
              <i className="bi bi-house-door me-1"></i>
              Home
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/balance">
              <i className="bi bi-wallet2 me-1"></i>
              Balance
            </Link>
           
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/balance-by-date">
              <i className="bi bi-calendar-date me-1"></i>
              Balance By Date
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/average-by-month">
              <i className="bi bi-bar-chart me-1"></i>
              Average By Month
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/category-overview">
              <i className="bi bi-pie-chart me-1"></i>
              Category Overview
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/transactions-by-category-date">
              <i className="bi bi-table me-1"></i>
              Transactions By Category
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/monthly-chart">
              <i className="bi bi-graph-up-arrow me-1"></i>
              Monthly Chart
            </Link>
          </div>
          
          <div className="d-lg-flex flex-lg-row flex-column gap-lg-2 mt-lg-0 mt-2">
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/add-transaction">
              <i className="bi bi-plus-circle me-1"></i>
              Add Transaction
            </Link>
            <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/transaction">
              <i className="bi bi-list-ul me-1"></i>
              Transactions
            </Link>
          </div>

          
          {role === "ADMIN" && (            
            <div className="d-lg-flex flex-lg-row flex-column gap-lg-2 mt-lg-0 mt-3 pt-lg-0 pt-2 border-top border-light border-opacity-25 d-lg-block">
              <span className="navbar-text text-warning fw-bold small d-lg-none mb-2">
                <i className="bi bi-shield-lock me-1"></i>
                Admin Panel
              </span>
               <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/accounts">
              <i className="bi bi-bank me-1"></i>
              Accounts
            </Link>
              <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/roles">
                <i className="bi bi-people me-1"></i>
                Roles
              </Link>
              <Link className="nav-link px-3 py-2 rounded-2 fw-medium transition-all" to="/category">
                <i className="bi bi-tags me-1"></i>
                Categories
              </Link>
            </div>
          )}
        </div>

        <div className="d-flex mt-lg-0 mt-3 pt-lg-0 pt-2 border-top border-light border-opacity-25 d-lg-block">
          <button className="btn btn-outline-light btn-lg px-4 fw-medium rounded-3" onClick={logout}>
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
);
}

export default Navbar;
