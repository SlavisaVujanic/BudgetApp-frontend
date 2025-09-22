import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

function AverageByMonth() {
  const { accountID } = useContext(AuthContext);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [avgIncome, setAvgIncome] = useState(0);
  const [avgExpense, setAvgExpense] = useState(0);

  const fetchData = async () => {
      if (!accountID) return; 
    try {
      const [incomeRes, expenseRes] = await Promise.all([
        api.get(`/transaction/averageIncomeByMonth/${accountID}/${year}/${month}`),
        api.get(`/transaction/averageExpenseByMonth/${accountID}/${year}/${month}`)
      ]);

      setAvgIncome(incomeRes.data);
      setAvgExpense(expenseRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [year, month, accountID]);

  return (
    <>
    
      
      <Navbar />
      
      <div className="container my-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-primary mb-3">Average Income & Expense</h2>
          <p className="lead text-muted">Monthly financial overview</p>
          <hr className="w-25 mx-auto border-primary border-2" />
        </div>

        <div className="row mb-5 justify-content-center">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title text-center mb-4 text-secondary">Select Period</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="year" className="form-label fw-semibold text-dark">Year</label>
                    <input
                      type="number"
                      id="year"
                      className="form-control form-control-lg border-2 shadow-sm"
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="month" className="form-label fw-semibold text-dark">Month</label>
                    <input
                      type="number"
                      id="month"
                      min="1"
                      max="12"
                      className="form-control form-control-lg border-2 shadow-sm"
                      value={month}
                      onChange={(e) => setMonth(Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div className="card text-white border-0 shadow-lg h-100 overflow-hidden position-relative">
              <div className="card-body d-flex flex-column align-items-center justify-content-center p-4 position-relative"
                   style={{background: 'linear-gradient(135deg, #28a745, #20c997)'}}>
                <div className="position-absolute top-0 end-0 p-3 opacity-25">
                  <FaArrowUp size={60} />
                </div>
                <div className="position-relative z-1 text-center">
                  <FaArrowUp size={40} className="mb-3" />
                  <h5 className="fw-bold mb-3">Average Income</h5>
                  <h3 className="display-6 fw-bold mb-0">
                    ${parseFloat(avgIncome).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </h3>
                </div>
              </div>
              <div className="card-footer bg-white text-center border-0 py-2">
                <small className="text-success fw-semibold">
                  <i className="bi bi-arrow-up-circle me-1"></i>
                  Income Stream
                </small>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 col-md-6">
            <div className="card text-white border-0 shadow-lg h-100 overflow-hidden position-relative">
              <div className="card-body d-flex flex-column align-items-center justify-content-center p-4 position-relative"
                   style={{background: 'linear-gradient(135deg, #dc3545, #fd7e14)'}}>
                <div className="position-absolute top-0 end-0 p-3 opacity-25">
                  <FaArrowDown size={60} />
                </div>
                <div className="position-relative z-1 text-center">
                  <FaArrowDown size={40} className="mb-3" />
                  <h5 className="fw-bold mb-3">Average Expense</h5>
                  <h3 className="display-6 fw-bold mb-0">
                    ${parseFloat(avgExpense).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </h3>
                </div>
              </div>
              <div className="card-footer bg-white text-center border-0 py-2">
                <small className="text-danger fw-semibold">
                  <i className="bi bi-arrow-down-circle me-1"></i>
                  Expense Flow
                </small>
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
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 15px;
        }
        
        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 1.5rem 3rem rgba(0,0,0,.2) !important;
        }
        
        .form-control:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
          transform: scale(1.02);
          transition: transform 0.2s ease;
        }
        
        .display-6 {
          font-size: 2.5rem;
        }
        
        @media (max-width: 768px) {
          .display-6 {
            font-size: 2rem;
          }
        }
      `}</style>
    </>
  );
}

export default AverageByMonth;
