import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function HomePage({ role }) {

  return (
    <>
      <Navbar />

      <div className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-3 fw-bold mb-4">Take Control of Your Finances</h1>
              <p className="lead fs-4 mb-4">
                BudgetApp is your comprehensive personal finance management solution. 
                Track expenses, manage income, analyze spending patterns, and make informed financial decisions.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/add-transaction" className="btn btn-light btn-lg px-4">
                  Start Tracking
                </Link>
                {role === "ADMIN" && (
                  <Link to="/category" className="btn btn-outline-light btn-lg px-4">
                    View Categories
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">Everything You Need to Manage Your Money</h2>
            <p className="lead text-muted">
              Simple, powerful tools to help you understand where your money goes and how to make it work better for you.
            </p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-plus-circle text-primary fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Transaction Management</h5>
                <p className="card-text text-muted">
                  Easily add, edit, and categorize your income and expenses. Keep track of every transaction 
                  with detailed descriptions and amounts.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-tags text-success fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Smart Categories</h5>
                <p className="card-text text-muted">
                  Organize your spending with customizable categories. See where your money goes 
                  and identify areas for potential savings.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-bar-chart text-info fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Insightful Reports</h5>
                <p className="card-text text-muted">
                  Get detailed monthly averages, spending trends, and visual reports 
                  to understand your financial habits better.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-calendar text-warning fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Monthly Tracking</h5>
                <p className="card-text text-muted">
                  Monitor your financial progress month by month. Set goals and see how 
                  you're performing against your budget targets.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-shield-check text-danger fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Secure & Private</h5>
                <p className="card-text text-muted">
                  Your financial data is protected with secure user accounts and role-based access. 
                  Only you can see your personal financial information.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4 text-center">
                <div className="bg-secondary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="bi bi-speedometer2 text-secondary fs-4"></i>
                </div>
                <h5 className="card-title mb-3">Easy to Use</h5>
                <p className="card-text text-muted">
                  Intuitive interface designed for everyone. No complex setup required - 
                  start managing your finances in minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h3 className="display-6 fw-bold mb-4">Why Choose BudgetApp?</h3>
              <div className="mb-4">
                <h5 className="fw-semibold mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Complete Financial Overview
                </h5>
                <p className="text-muted mb-3">
                  Get a comprehensive view of your income, expenses, and spending patterns all in one place.
                </p>
              </div>
              <div className="mb-4">
                <h5 className="fw-semibold mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Make Better Decisions
                </h5>
                <p className="text-muted mb-3">
                  Use data-driven insights to identify spending habits and make smarter financial choices.
                </p>
              </div>
              <div className="mb-4">
                <h5 className="fw-semibold mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  Save Time & Money
                </h5>
                <p className="text-muted mb-3">
                  Automate your expense tracking and discover opportunities to cut unnecessary costs.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="bg-white rounded-3 shadow p-4">
                <h4 className="mb-3">Ready to Start?</h4>
                <p className="text-muted mb-4">
                  Join thousands of users who have taken control of their finances with BudgetApp. 
                  Start your journey to financial wellness today.
                </p>
                <div className="d-grid gap-2">
                  <Link to="/add-transaction" className="btn btn-primary btn-lg">
                    Add Your First Transaction
                  </Link>
                  <Link to="/average-by-month" className="btn btn-outline-primary">
                    View Sample Reports
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <h5 className="mb-3">BudgetApp</h5>
              <p className="text-light mb-0">
                Your trusted partner in personal finance management. Take control, make informed decisions, 
                and achieve your financial goals.
              </p>
            </div>
            <div className="col-md-6 mb-4">
              <h6 className="mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><Link to="/add-transaction" className="text-light text-decoration-none">Add Transaction</Link></li>
                <li className="mb-2"><Link to="/balance-by-date" className="text-light text-decoration-none">Monthly Reports</Link></li>
              </ul>
            </div>
          </div>
          <hr className="my-4 border-secondary" />
          <div className="text-center">
            <p className="text-light mb-0">
              © 2025 BudgetApp. Built with care for your financial success.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default HomePage;