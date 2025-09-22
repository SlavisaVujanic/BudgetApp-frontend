import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "bootstrap/dist/css/bootstrap.min.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryOverview() {
  const { accountID } = useContext(AuthContext);
  const [incomeData, setIncomeData] = useState({});
  const [expenseData, setExpenseData] = useState({});

  useEffect(() => {
      if (!accountID) return; 
    const fetchData = async () => {
      try {
        const [incomeRes, expenseRes] = await Promise.all([
          api.get(`/transaction/incomeByCategory/${accountID}`),
          api.get(`/transaction/expenseByCategory/${accountID}`)
        ]);

        setIncomeData(incomeRes.data);
        setExpenseData(expenseRes.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [accountID]);

  const prepareChartData = (data, colors) => ({
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: colors,
        borderWidth: 1,
      },
    ],
  });

  const incomeChartData = prepareChartData(
    incomeData,
    ["#28a745", "#20c997", "#198754", "#0d6efd", "#ffc107"]
  );

  const expenseChartData = prepareChartData(
    expenseData,
    ["#dc3545", "#fd7e14", "#fd3a4a", "#6c757d", "#6610f2"]
  );

 return (
    <>
      <Navbar />
      
      <div className="container my-5">
  
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-primary mb-3">Income & Expense by Category</h2>
          <p className="lead text-muted">Analyze your financial distribution across different categories</p>
          <hr className="w-25 mx-auto border-primary border-2" />
        </div>

        <div className="row g-4">
        
          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-lg h-100 overflow-hidden">
              <div className="card-header bg-gradient text-white text-center py-3 border-0"
                   style={{background: 'linear-gradient(135deg, #28a745, #20c997)'}}>
                <div className="d-flex align-items-center justify-content-center">
                  <svg width="24" height="24" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l10 10h-6v10h-8V12H2l10-10z"/>
                  </svg>
                  <h5 className="card-title mb-0 fw-bold">Income by Category</h5>
                </div>
                <small className="opacity-75">Revenue Distribution</small>
              </div>
              <div className="card-body p-4 bg-light">
                <Pie data={incomeChartData} />
              </div>
              <div className="card-footer bg-white border-0 text-center py-3">
                <small className="text-success fw-semibold">
                  <i className="bi bi-graph-up me-1"></i>
                  Total Income Sources
                </small>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-lg h-100 overflow-hidden">
              <div className="card-header bg-gradient text-white text-center py-3 border-0"
                   style={{background: 'linear-gradient(135deg, #dc3545, #fd7e14)'}}>
                <div className="d-flex align-items-center justify-content-center">
                  <svg width="24" height="24" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 22L2 12h6V2h8v10h6l-10 10z"/>
                  </svg>
                  <h5 className="card-title mb-0 fw-bold">Expense by Category</h5>
                </div>
                <small className="opacity-75">Spending Breakdown</small>
              </div>
              <div className="card-body p-4 bg-light">
                <Pie data={expenseChartData} />
              </div>
              <div className="card-footer bg-white border-0 text-center py-3">
                <small className="text-danger fw-semibold">
                  <i className="bi bi-graph-down me-1"></i>
                  Total Expense Categories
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
        
        .card-header {
          border-radius: 15px 15px 0 0 !important;
        }
        
        .card-footer {
          border-radius: 0 0 15px 15px !important;
        }
        
        .bg-gradient {
          position: relative;
        }
        
        .bg-gradient::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          pointer-events: none;
        }
        
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2.5rem;
          }
          
          .container {
            padding-left: 15px;
            padding-right: 15px;
          }
        }
      `}</style>
    </>
  );
}

export default CategoryOverview;
