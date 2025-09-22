import { useEffect, useState, useContext } from "react";
import api from "../utils/axiosConfig";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { FaArrowUp, FaArrowDown, FaWallet } from "react-icons/fa";

function ReportsBalance() {
  const {accountID} = useContext(AuthContext);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
  if (!accountID) return; 

    const fetchData = async () => {
        if (!accountID) return; 
      try {
        const [incomeRes, expenseRes, balanceRes] = await Promise.all([
          api.get(`/transaction/totalIncome/${accountID}`),
          api.get(`/transaction/totalExpense/${accountID}`),
          api.get(`/transaction/balance/${accountID}`)
        ]);

        setTotalIncome(incomeRes.data);
        setTotalExpense(expenseRes.data);
        setBalance(balanceRes.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [accountID]);

 return (
    <>
      <Navbar />
      <div className="container my-5">
      
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-3" 
              style={{
                background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
            Financial Overview
          </h1>
          <p className="lead text-muted">
            Monitor your financial health with real-time insights
          </p>
          <div className="bg-light rounded-pill d-inline-block px-3 py-1">
            <small className="text-muted">
              <i className="bi bi-calendar3 me-1"></i>
              Updated in real-time
            </small>
          </div>
        </div>

        <div className="row g-4 mb-5">

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 overflow-hidden position-relative"
                 style={{
                   borderRadius: '20px',
                   background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                   transition: 'all 0.3s ease'
                 }}
                 onMouseEnter={(e) => {
                   e.currentTarget.style.transform = 'translateY(-8px)';
                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(34,197,94,0.3)';
                 }}
                 onMouseLeave={(e) => {
                   e.currentTarget.style.transform = 'translateY(0)';
                   e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                 }}>

              <div className="position-absolute top-0 end-0 opacity-10">
                <div style={{
                  width: '120px',
                  height: '120px',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3) 2px, transparent 2px)',
                  backgroundSize: '20px 20px',
                  transform: 'rotate(45deg) translate(20px, -20px)'
                }}></div>
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaArrowUp size={28} />
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Total Income</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.5rem'}}>
                  ${totalIncome.toLocaleString()}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-arrow-up-short me-1"></i>
                    <small className="opacity-75">Positive cash flow</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 overflow-hidden position-relative"
                 style={{
                   borderRadius: '20px',
                   background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                   transition: 'all 0.3s ease'
                 }}
                 onMouseEnter={(e) => {
                   e.currentTarget.style.transform = 'translateY(-8px)';
                   e.currentTarget.style.boxShadow = '0 20px 40px rgba(239,68,68,0.3)';
                 }}
                 onMouseLeave={(e) => {
                   e.currentTarget.style.transform = 'translateY(0)';
                   e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                 }}>

              <div className="position-absolute top-0 end-0 opacity-10">
                <div style={{
                  width: '120px',
                  height: '120px',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3) 2px, transparent 2px)',
                  backgroundSize: '20px 20px',
                  transform: 'rotate(45deg) translate(20px, -20px)'
                }}></div>
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaArrowDown size={28} />
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Total Expenses</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.5rem'}}>
                  ${totalExpense.toLocaleString()}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-arrow-down-short me-1"></i>
                    <small className="opacity-75">Money outflow</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 overflow-hidden position-relative"
                 style={{
                   borderRadius: '20px',
                   background: balance >= 0 
                     ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                     : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                   transition: 'all 0.3s ease'
                 }}
                 onMouseEnter={(e) => {
                   e.currentTarget.style.transform = 'translateY(-8px)';
                   e.currentTarget.style.boxShadow = balance >= 0 
                     ? '0 20px 40px rgba(59,130,246,0.3)'
                     : '0 20px 40px rgba(245,158,11,0.3)';
                 }}
                 onMouseLeave={(e) => {
                   e.currentTarget.style.transform = 'translateY(0)';
                   e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                 }}>

              <div className="position-absolute top-0 end-0 opacity-10">
                <div style={{
                  width: '120px',
                  height: '120px',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3) 2px, transparent 2px)',
                  backgroundSize: '20px 20px',
                  transform: 'rotate(45deg) translate(20px, -20px)'
                }}></div>
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaWallet size={28} />
                  </div>
                  <div className="text-end">
                    <div className={`badge ${balance >= 0 ? 'bg-success' : 'bg-warning'} bg-opacity-20 text-white`}>
                      {balance >= 0 ? 'Positive' : 'Negative'}
                    </div>
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Current Balance</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.5rem'}}>
                  ${Math.abs(balance).toLocaleString()}
                  {balance < 0 && <small className="ms-2 opacity-75">deficit</small>}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className={`bi ${balance >= 0 ? 'bi-check-circle' : 'bi-exclamation-triangle'} me-1`}></i>
                    <small className="opacity-75">
                      {balance >= 0 ? 'Healthy balance' : 'Needs attention'}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{borderRadius: '15px'}}>
              <div className="card-body p-4">
                <h5 className="card-title mb-3">
                  <i className="bi bi-lightbulb text-warning me-2"></i>
                  Quick Insights
                </h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-light rounded-3">
                      <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                        <i className="bi bi-percent text-primary"></i>
                      </div>
                      <div>
                        <small className="text-muted">Expense Ratio</small>
                        <div className="fw-semibold">
                          {totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : 0}%
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-light rounded-3">
                      <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                        <i className="bi bi-piggy-bank text-success"></i>
                      </div>
                      <div>
                        <small className="text-muted">Savings Rate</small>
                        <div className="fw-semibold">
                          {totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : 0}%
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="d-flex align-items-center p-3 bg-light rounded-3">
                      <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                        <i className="bi bi-graph-up text-info"></i>
                      </div>
                      <div>
                        <small className="text-muted">Financial Health</small>
                        <div className="fw-semibold">
                          {balance >= totalIncome * 0.2 ? 'Excellent' : 
                           balance >= 0 ? 'Good' : 
                           balance >= -totalIncome * 0.1 ? 'Fair' : 'Poor'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReportsBalance;