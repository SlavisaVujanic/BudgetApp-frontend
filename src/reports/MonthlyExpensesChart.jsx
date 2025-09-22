import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import { Bar } from "react-chartjs-2";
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

function MonthlyExpensesChart() {
  const { accountID } = useContext(AuthContext);
  const [year, setYear] = useState(new Date().getFullYear());
  const [monthlyExpenses, setMonthlyExpenses] = useState({});

  const months = [
    "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE",
    "JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"
  ];

  useEffect(() => {
      if (!accountID) return; 
    const fetchData = async () => {
      try {
        const res = await api.get(`/transaction/monthlyExpenses/${accountID}/${year}`);
        setMonthlyExpenses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [accountID, year]);

  const data = {
    labels: months.map(m => m.charAt(0) + m.slice(1).toLowerCase()),
    datasets: [
      {
        label: "Expenses",
        data: months.map((m) => monthlyExpenses[m] || 0),
        backgroundColor: "#dc3545",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: `Monthly Expenses for ${year}` },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: $${context.parsed.y}`,
        },
      },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  return (
    <>
      <Navbar />
      
      <div className="container my-5">

        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-primary mb-3">Monthly Expenses - {year}</h2>
          <p className="lead text-muted">Track your spending patterns throughout the year</p>
          <hr className="w-25 mx-auto border-primary border-2" />
        </div>

        <div className="row mb-5 justify-content-center">
          <div className="col-lg-4 col-md-6">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-gradient text-white py-3 border-0"
                   style={{background: 'linear-gradient(135deg, #6f42c1, #e83e8c)'}}>
                <div className="d-flex align-items-center justify-content-center">
                  <svg width="20" height="20" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                  </svg>
                  <h5 className="mb-0 fw-bold">Select Year</h5>
                </div>
              </div>
              <div className="card-body p-4">
                <label className="form-label fw-semibold text-dark mb-3">
                  <i className="bi bi-calendar-year me-2 text-primary"></i>Year
                </label>
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-light border-2">
                    <i className="bi bi-calendar3 text-primary"></i>
                  </span>
                  <input
                    type="number"
                    className="form-control form-control-lg border-2 shadow-sm"
                    value={year}
                    min="2000"
                    max="2030"
                    onChange={(e) => setYear(parseInt(e.target.value))}
                  />
                </div>
                <div className="mt-3">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Select a year to view monthly expense data
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-lg overflow-hidden">
          <div className="card-header bg-gradient text-white py-4 border-0"
               style={{background: 'linear-gradient(135deg, #dc3545, #fd7e14)'}}>
            <div className="text-center">
              <div className="d-flex align-items-center justify-content-center mb-2">
                <svg width="24" height="24" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
                <h4 className="mb-0 fw-bold">Monthly Expense Analysis</h4>
              </div>
              <p className="mb-0 opacity-75">Detailed breakdown of your spending by month</p>
            </div>
          </div>
          
          <div className="card-body p-4 bg-light">
            <div className="chart-container" style={{position: 'relative', minHeight: '400px'}}>
              <Bar data={data} options={options} />
            </div>
          </div>

          <div className="card-footer bg-white border-0 py-4">
            <div className="row text-center g-3">
              <div className="col-md-3">
                <div className="p-3 bg-light rounded-3">
                  <h6 className="text-muted mb-1">Total Expenses</h6>
                  <h5 className="fw-bold text-danger mb-0">
                    ${data.datasets[0].data.reduce((a, b) => a + b, 0).toLocaleString()}
                  </h5>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 bg-light rounded-3">
                  <h6 className="text-muted mb-1">Monthly Average</h6>
                  <h5 className="fw-bold text-info mb-0">
                    ${Math.round(data.datasets[0].data.reduce((a, b) => a + b, 0) / 12).toLocaleString()}
                  </h5>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 bg-light rounded-3">
                  <h6 className="text-muted mb-1">Highest Month</h6>
                  <h5 className="fw-bold text-warning mb-0">
                    ${Math.max(...data.datasets[0].data).toLocaleString()}
                  </h5>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 bg-light rounded-3">
                  <h6 className="text-muted mb-1">Lowest Month</h6>
                  <h5 className="fw-bold text-success mb-0">
                    ${Math.min(...data.datasets[0].data).toLocaleString()}
                  </h5>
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
          transform: translateY(-3px);
          box-shadow: 0 1.5rem 3rem rgba(0,0,0,.2) !important;
        }
        
        .form-control:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
          transform: scale(1.02);
          transition: all 0.2s ease;
        }
        
        .input-group-text {
          transition: all 0.2s ease;
        }
        
        .form-control:focus + .input-group-text,
        .input-group:focus-within .input-group-text {
          border-color: #0d6efd;
          background-color: rgba(13, 110, 253, 0.1);
        }
        
        .chart-container {
          background: linear-gradient(145deg, #ffffff, #f8f9fa);
          border-radius: 10px;
          padding: 20px;
          box-shadow: inset 0 2px 4px rgba(0,0,0,.1);
        }
        
        .card-header {
          border-radius: 15px 15px 0 0 !important;
        }
        
        .card-footer {
          border-radius: 0 0 15px 15px !important;
        }
        
        .bg-light {
          transition: all 0.2s ease;
        }
        
        .bg-light:hover {
          background-color: rgba(13, 110, 253, 0.05) !important;
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2.5rem;
          }
          
          .container {
            padding-left: 15px;
            padding-right: 15px;
          }
          
          .chart-container {
            padding: 15px;
            min-height: 300px;
          }
          
          .card-footer .row > div {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </>
  );
}

export default MonthlyExpensesChart;
