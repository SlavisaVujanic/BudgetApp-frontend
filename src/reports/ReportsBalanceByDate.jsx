import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import { FaArrowUp, FaArrowDown, FaWallet } from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function ReportsBalanceByDate() {
  const { accountID } = useContext(AuthContext);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);

  const formatDateForAPI = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const fetchData = async () => {
    if (!startDate || !endDate || !accountID) return;

    try {
      const start = formatDateForAPI(startDate);
      const end = formatDateForAPI(endDate);

      const [incomeRes, expenseRes, balanceRes, transactionsRes] = await Promise.all([
        api.get(`/transaction/totalIncomeBetweenDates/${accountID}?start=${start}&end=${end}`),
        api.get(`/transaction/totalExpenseBetweenDates/${accountID}?start=${start}&end=${end}`),
        api.get(`/transaction/balanceBetweenDates/${accountID}?start=${start}&end=${end}`),
        api.get(`/transaction/betweenDates/${accountID}?start=${start}&end=${end}`)
      ]);

      setTotalIncome(incomeRes.data);
      setTotalExpense(expenseRes.data);
      setBalance(balanceRes.data);
      setTransactions(transactionsRes.data.slice(0,5));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [startDate, endDate, accountID]);

  const chartData = {
    labels: ["Income", "Expense", "Balance"],
    datasets: [
      {
        label: "Amount",
        data: [totalIncome, totalExpense, balance],
        backgroundColor: ["#28a745", "#dc3545", "#007bff"],
      },
    ],
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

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
            <i className="bi bi-graph-up-arrow me-3"></i>
            Financial Overview by Date
          </h1>
          <p className="lead text-muted mb-4">
            Analyze your financial performance within a specific time period
          </p>
        </div>

        <div className="card border-0 shadow-sm mb-5" style={{borderRadius: '20px'}}>
          <div className="card-header bg-light border-0 py-4" 
               style={{borderRadius: '20px 20px 0 0'}}>
            <h5 className="mb-0 fw-semibold text-center">
              <i className="bi bi-calendar-range text-primary me-2"></i>
              Select Date Range
            </h5>
          </div>
          <div className="card-body p-4">
            <div className="row justify-content-center g-4">
              <div className="col-lg-3 col-md-4">
                <label className="form-label fw-semibold text-dark mb-3">
                  <i className="bi bi-calendar-event text-success me-2"></i>
                  Start Date
                </label>
                <div className="position-relative">
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    dateFormat="dd-MM-yyyy"
                    className="form-control shadow-sm border-0 bg-light text-center fw-medium"
                    maxDate={new Date()}
                    style={{
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontSize: '1.1rem'
                    }}
                    placeholderText="Select start date"
                  />
                  <div className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted">
                    <i className="bi bi-calendar3"></i>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-2 col-md-4 d-flex align-items-center justify-content-center">
                <div className="text-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                       style={{width: '50px', height: '50px'}}>
                    <i className="bi bi-arrow-right text-primary fs-5"></i>
                  </div>
                  <small className="text-muted d-block">to</small>
                </div>
              </div>
              
              <div className="col-lg-3 col-md-4">
                <label className="form-label fw-semibold text-dark mb-3">
                  <i className="bi bi-calendar-check text-danger me-2"></i>
                  End Date
                </label>
                <div className="position-relative">
                  <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    dateFormat="dd-MM-yyyy"
                    className="form-control shadow-sm border-0 bg-light text-center fw-medium"
                    maxDate={new Date()}
                    style={{
                      borderRadius: '12px',
                      padding: '12px 16px',
                      fontSize: '1.1rem'
                    }}
                    placeholderText="Select end date"
                  />
                  <div className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted">
                    <i className="bi bi-calendar3"></i>
                  </div>
                </div>
              </div>
            </div>
            
            {startDate && endDate && (
              <div className="text-center mt-4">
                <div className="bg-primary bg-opacity-10 rounded-pill d-inline-block px-4 py-2">
                  <small className="text-primary fw-medium">
                    <i className="bi bi-clock-history me-1"></i>
                    Analyzing {Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))} days of data
                  </small>
                </div>
              </div>
            )}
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
                <FaArrowUp size={120} style={{transform: 'rotate(15deg) translate(20px, -20px)'}} />
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaArrowUp size={32} />
                  </div>
                  <div className="text-end">
                    <div className="badge bg-white bg-opacity-20 text-white">
                      Income
                    </div>
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Total Income</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.8rem'}}>
                  ${totalIncome.toLocaleString()}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-trending-up me-2"></i>
                    <small className="opacity-75">Money earned in period</small>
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
                <FaArrowDown size={120} style={{transform: 'rotate(-15deg) translate(20px, -20px)'}} />
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaArrowDown size={32} />
                  </div>
                  <div className="text-end">
                    <div className="badge bg-white bg-opacity-20 text-white">
                      Expense
                    </div>
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Total Expenses</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.8rem'}}>
                  ${totalExpense.toLocaleString()}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-trending-down me-2"></i>
                    <small className="opacity-75">Money spent in period</small>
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
                <FaWallet size={120} style={{transform: 'rotate(15deg) translate(20px, -20px)'}} />
              </div>

              <div className="card-body p-4 text-white position-relative">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="bg-white bg-opacity-20 rounded-circle p-3">
                    <FaWallet size={32} />
                  </div>
                  <div className="text-end">
                    <div className={`badge ${balance >= 0 ? 'bg-success' : 'bg-warning'} bg-opacity-30 text-white`}>
                      {balance >= 0 ? 'Surplus' : 'Deficit'}
                    </div>
                  </div>
                </div>
                
                <h6 className="card-title opacity-90 mb-2">Net Balance</h6>
                <h2 className="fw-bold mb-0" style={{fontSize: '2.8rem'}}>
                  ${Math.abs(balance).toLocaleString()}
                  {balance < 0 && <small className="ms-2 opacity-75 fs-6">loss</small>}
                </h2>
                
                <div className="mt-3">
                  <div className="d-flex align-items-center">
                    <i className={`bi ${balance >= 0 ? 'bi-check-circle' : 'bi-exclamation-triangle'} me-2`}></i>
                    <small className="opacity-75">
                      {balance >= 0 ? 'Positive cash flow' : 'Negative cash flow'}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-5" style={{borderRadius: '20px'}}>
          <div className="card-header bg-light border-0 py-4" 
               style={{borderRadius: '20px 20px 0 0'}}>
            <div className="d-flex align-items-center justify-content-between">
              <h5 className="mb-0 fw-semibold">
                <i className="bi bi-bar-chart-fill text-primary me-2"></i>
                Financial Summary Chart
              </h5>
              <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                Visual Analysis
              </div>
            </div>
          </div>
          <div className="card-body p-5">
            <div className="position-relative" style={{height: '400px'}}>
              <Bar
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { 
                    legend: { 
                      display: false 
                    },
                    tooltip: {
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      titleColor: 'white',
                      bodyColor: 'white',
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderWidth: 1,
                      cornerRadius: 8
                    }
                  },
                  scales: { 
                    y: { 
                      beginAtZero: true,
                      grid: {
                        color: 'rgba(0,0,0,0.05)'
                      },
                      ticks: {
                        color: '#6b7280'
                      }
                    }, 
                    x: { 
                      beginAtZero: true,
                      grid: {
                        display: false
                      },
                      ticks: {
                        color: '#6b7280',
                        font: {
                          weight: '500'
                        }
                      }
                    } 
                  },
                }}
              />
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm" style={{borderRadius: '20px'}}>
          <div className="card-header bg-light border-0 py-4" 
               style={{borderRadius: '20px 20px 0 0'}}>
            <div className="d-flex align-items-center justify-content-between">
              <h5 className="mb-0 fw-semibold">
                <i className="bi bi-list-ul text-primary me-2"></i>
                Transaction Details
              </h5>
              <div className="badge bg-info bg-opacity-10 text-info px-3 py-2">
                {transactions.length} transactions
              </div>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-calendar3 me-1"></i>Date
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-file-text me-1"></i>Description
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted text-center">
                      <i className="bi bi-tag me-1"></i>Type
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted text-end">
                      <i className="bi bi-currency-dollar me-1"></i>Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5">
                        <div className="text-muted">
                          <i className="bi bi-inbox display-4 mb-3 d-block"></i>
                          <h5 className="text-muted mb-2">No transactions found</h5>
                          <p className="mb-0">Try adjusting your date range to see more results</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    transactions.map((t, idx) => (
                      <tr key={idx} 
                          style={{
                            borderLeft: `4px solid ${t.type === 'INCOME' ? '#22c55e' : '#ef4444'}`,
                            transition: 'all 0.2s ease'
                          }}>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center">
                            <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" 
                                 style={{width: '35px', height: '35px'}}>
                              <i className="bi bi-calendar-day text-muted"></i>
                            </div>
                            <div>
                              <div className="fw-medium">{formatDateDisplay(t.date)}</div>
                              <small className="text-muted">
                                {new Date(t.date).toLocaleDateString('en-US', { weekday: 'short' })}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="fw-medium text-dark">{t.description}</div>
                          <small className="text-muted">Transaction details</small>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`badge px-3 py-2 rounded-pill ${
                            t.type === 'INCOME' 
                              ? 'bg-success bg-opacity-10 text-success border border-success border-opacity-25' 
                              : 'bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25'
                          }`}>
                            <i className={`bi ${t.type === 'INCOME' ? 'bi-arrow-up' : 'bi-arrow-down'} me-1`}></i>
                            {t.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-end">
                          <div className={`fw-bold fs-5 ${t.type === 'INCOME' ? 'text-success' : 'text-danger'}`}>
                            {t.type === 'INCOME' ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {transactions.length > 0 && (
          <div className="row mt-5">
            <div className="col-12">
              <div className="card border-0 shadow-sm" style={{borderRadius: '15px'}}>
                <div className="card-body p-4">
                  <h5 className="card-title mb-3">
                    <i className="bi bi-lightbulb text-warning me-2"></i>
                    Period Insights
                  </h5>
                  <div className="row g-3">
                    <div className="col-md-3">
                      <div className="d-flex align-items-center p-3 bg-light rounded-3">
                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                          <i className="bi bi-arrow-repeat text-primary"></i>
                        </div>
                        <div>
                          <small className="text-muted">Avg per Day</small>
                          <div className="fw-semibold">
                            ${startDate && endDate ? ((totalIncome - totalExpense) / Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))).toFixed(2) : '0'}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="d-flex align-items-center p-3 bg-light rounded-3">
                        <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                          <i className="bi bi-percent text-success"></i>
                        </div>
                        <div>
                          <small className="text-muted">Expense Ratio</small>
                          <div className="fw-semibold">
                            {totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : 0}%
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="d-flex align-items-center p-3 bg-light rounded-3">
                        <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3">
                          <i className="bi bi-graph-up text-info"></i>
                        </div>
                        <div>
                          <small className="text-muted">Total Transactions</small>
                          <div className="fw-semibold">
                            {transactions.length} items
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="d-flex align-items-center p-3 bg-light rounded-3">
                        <div className={`${balance >= 0 ? 'bg-success' : 'bg-warning'} bg-opacity-10 rounded-circle p-2 me-3`}>
                          <i className={`bi ${balance >= 0 ? 'bi-check-circle' : 'bi-exclamation-triangle'} ${balance >= 0 ? 'text-success' : 'text-warning'}`}></i>
                        </div>
                        <div>
                          <small className="text-muted">Period Status</small>
                          <div className="fw-semibold">
                            {balance >= 0 ? 'Profitable' : 'Loss'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ReportsBalanceByDate;
