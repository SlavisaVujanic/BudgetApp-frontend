import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import "bootstrap/dist/css/bootstrap.min.css";

function TransactionsByCategoryDate() {
  const { accountID } = useContext(AuthContext);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [transactions, setTransactions] = useState([]);

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return format(d, "dd-MM-yyyy");
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get(`/category`);
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!selectedCategory || !startDate || !endDate || !accountID) return;
      try {
        const start = format(startDate, "yyyy-MM-dd");
        const end = format(endDate, "yyyy-MM-dd");

        const res = await api.get(
          `/transaction/byCategoryAndDate/${accountID}/${selectedCategory}?start=${start}&end=${end}`
        );
        setTransactions(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTransactions();
  }, [accountID, selectedCategory, startDate, endDate]);

  return (
    <>
      <Navbar />
      
      <div className="container-fluid" style={{position: 'relative', zIndex: 1}}>
        <div className="container my-5">

          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-primary mb-3">Transactions by Category and Date</h2>
            <p className="lead text-muted">Filter and analyze your transaction history</p>
            <hr className="w-25 mx-auto border-primary border-2" />
          </div>

          <div className="row mb-5 g-4">
            <div className="col-12">
              <div className="card border-0 shadow-sm" style={{position: 'relative', zIndex: 1000, overflow: 'visible'}}>
                <div className="card-header bg-gradient text-white py-3 border-0"
                     style={{background: 'linear-gradient(135deg, #6f42c1, #e83e8c)'}}>
                  <div className="d-flex align-items-center justify-content-center">
                    <svg width="20" height="20" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z"/>
                    </svg>
                    <h5 className="mb-0 fw-bold">Filter Options</h5>
                  </div>
                </div>
                <div className="card-body p-4" style={{overflow: 'visible'}}>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-tags me-2 text-primary"></i>Category
                      </label>
                      <select
                        className="form-select form-select-lg border-2 shadow-sm"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                      >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                          <option key={cat.categoryID} value={cat.categoryID}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-3 d-flex flex-column">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-calendar-event me-2 text-success"></i>Start Date
                      </label>
                      <div className="datepicker-wrapper">
                        <DatePicker
                          selected={startDate}
                          onChange={(date) => setStartDate(date)}
                          dateFormat="dd-MM-yyyy"
                          className="form-control form-control-lg border-2 shadow-sm"
                          placeholderText="Select start date"
                          maxDate={new Date()}
                        />
                      </div>
                    </div>
                    <div className="col-md-3 d-flex flex-column">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-calendar-check me-2 text-warning"></i>End Date
                      </label>
                      <div className="datepicker-wrapper">
                        <DatePicker
                          selected={endDate}
                          onChange={(date) => setEndDate(date)}
                          dateFormat="dd-MM-yyyy"
                          className="form-control form-control-lg border-2 shadow-sm"
                          placeholderText="Select end date"
                          maxDate={new Date()}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{height: '20px'}}></div>

          <div className="card border-0 shadow-lg" style={{position: 'relative', zIndex: 1}}>
            <div className="card-header bg-gradient text-white py-3 border-0"
                 style={{background: 'linear-gradient(135deg, #17a2b8, #20c997)'}}>
              <div className="d-flex align-items-center justify-content-center">
                <svg width="20" height="20" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
                <h5 className="mb-0 fw-bold">Transaction History</h5>
              </div>
              <small className="opacity-75 d-block text-center mt-1">Detailed financial records</small>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0 align-middle">
                  <thead className="table-light border-0">
                    <tr>
                      <th className="py-3 px-4 fw-semibold text-secondary border-0">
                        <i className="bi bi-calendar3 me-2"></i>Date
                      </th>
                      <th className="py-3 px-4 fw-semibold text-secondary border-0">
                        <i className="bi bi-file-text me-2"></i>Description
                      </th>
                      <th className="py-3 px-4 fw-semibold text-secondary border-0">
                        <i className="bi bi-currency-dollar me-2"></i>Amount
                      </th>
                      <th className="py-3 px-4 fw-semibold text-secondary border-0">
                        <i className="bi bi-tag me-2"></i>Type
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center py-5">
                          <div className="text-muted">
                            <svg width="48" height="48" className="mb-3 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <h6 className="fw-semibold">No transactions found</h6>
                            <p className="mb-0">Try adjusting your filter criteria</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      transactions.map((tx) => (
                        <tr key={tx.id} className="border-0">
                          <td className="py-3 px-4 border-0">
                            <span className="badge bg-light text-dark px-3 py-2">
                              {formatDateDisplay(tx.date)}
                            </span>
                          </td>
                          <td className="py-3 px-4 border-0">
                            <div className="fw-semibold text-dark">{tx.description}</div>
                          </td>
                          <td className="py-3 px-4 border-0">
                            <span className="fw-bold fs-6 text-primary">
                              ${parseFloat(tx.amount).toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                              })}
                            </span>
                          </td>
                          <td className="py-3 px-4 border-0">
                            <span className={`badge px-3 py-2 fs-6 ${
                              tx.type === 'INCOME' 
                                ? 'bg-success text-white' 
                                : 'bg-danger text-white'
                            }`}>
                              {tx.type === 'INCOME' ? (
                                <i className="bi bi-arrow-up me-1"></i>
                              ) : (
                                <i className="bi bi-arrow-down me-1"></i>
                              )}
                              {tx.type}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-footer bg-white border-0 py-3">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
                  </small>
                </div>
                <div className="col-md-6 text-md-end">
                  <small className="text-muted">
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Last updated: {new Date().toLocaleTimeString()}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        body {
          background-color: #f8f9fa;
        }
        
        .card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          border-radius: 15px;
        }
        
        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,.15) !important;
        }
        
        /* DatePicker positioning fixes */
        .datepicker-wrapper {
          position: relative;
          z-index: 9999;
        }
        
        .react-datepicker-wrapper {
          width: 100% !important;
          position: relative;
          z-index: 9999;
        }
        
        .react-datepicker-popper {
          z-index: 9999 !important;
          position: absolute !important;
          transform: none !important;
        }
        
        .react-datepicker {
          z-index: 9999 !important;
          position: relative !important;
          box-shadow: 0 1rem 3rem rgba(0,0,0,.3) !important;
          border: 2px solid #0d6efd !important;
        }
        
        .react-datepicker__triangle {
          display: none !important;
        }
        
        /* Prevent container clipping */
        .container-fluid {
          overflow: visible !important;
        }
        
        .container {
          overflow: visible !important;
        }
        
        .row {
          overflow: visible !important;
        }
        
        .col-12,
        .col-md-3,
        .col-md-4 {
          overflow: visible !important;
        }
        
        .form-control:focus,
        .form-select:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
          transform: scale(1.01);
          transition: all 0.2s ease;
        }
        
        .table-hover tbody tr:hover {
          background-color: rgba(13, 110, 253, 0.05);
          transform: scale(1.01);
          transition: all 0.2s ease;
        }
        
        .badge {
          transition: transform 0.2s ease;
        }
        
        .badge:hover {
          transform: scale(1.05);
        }
        
        .card-header {
          border-radius: 15px 15px 0 0 !important;
        }
        
        .card-footer {
          border-radius: 0 0 15px 15px !important;
        }
        
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2.5rem;
          }
          
          .container {
            padding-left: 15px;
            padding-right: 15px;
          }
          
          .table td, .table th {
            padding: 0.75rem 0.5rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </>
  );
}

export default TransactionsByCategoryDate;
