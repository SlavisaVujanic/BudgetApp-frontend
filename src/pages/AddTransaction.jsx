import { useState, useEffect, useContext } from "react";
import api from "../utils/axiosConfig";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

function AddTransaction() {
  const { accountID } = useContext(AuthContext);

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    categoryID: "",
    description: "",
    amount: "",
    type: "INCOME",
    date: null,
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/category");
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.categoryID) newErrors.categoryID = "Category is required.";

    if (!formData.description.trim()) newErrors.description = "Description is required.";
    else if (formData.description.length > 255) newErrors.description = "Maximum 255 characters allowed.";

    if (!formData.amount) newErrors.amount = "Amount is required.";
    else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) newErrors.amount = "Amount must be a positive number.";

    if (!formData.type) newErrors.type = "Type is required.";

    if (!formData.date) newErrors.date = "Date is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const formattedDate = format(formData.date, "yyyy-MM-dd");

      await api.post("/transaction/add", {
        account: { accountID: parseInt(accountID) },
        category: { categoryID: parseInt(formData.categoryID) },
        description: formData.description,
        amount: parseFloat(formData.amount),
        type: formData.type,
        date: formattedDate,
      });

      setMessage("Transaction added successfully!");
      setFormData({
        categoryID: "",
        description: "",
        amount: "",
        type: "INCOME",
        date: null,
      });
      setErrors({});
    } catch (err) {
      console.error(err);
      setMessage("Failed to add transaction.");
    }
  };

  return (
    <>
      <Navbar />
      
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-6">

            <div className="text-center mb-5">
              <div className="mb-4">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center" 
                     style={{width: '80px', height: '80px'}}>
                  <svg width="40" height="40" fill="white" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                </div>
              </div>
              <h2 className="display-6 fw-bold text-primary mb-3">Add Transaction</h2>
              <p className="lead text-muted">Record your income and expenses</p>
              <hr className="w-25 mx-auto border-primary border-2" />
            </div>

            {message && (
              <div className="alert alert-success border-0 shadow-sm mb-4" role="alert">
                <div className="d-flex align-items-center">
                  <svg width="20" height="20" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  <span className="fw-semibold">{message}</span>
                </div>
              </div>
            )}

            <div className="card border-0 shadow-lg">
              <div className="card-header bg-gradient text-white py-4 border-0"
                   style={{background: 'linear-gradient(135deg, #0d6efd, #6f42c1)'}}>
                <div className="text-center">
                  <h5 className="mb-0 fw-bold">Transaction Details</h5>
                  <small className="opacity-75">Fill out the form below to add a new transaction</small>
                </div>
              </div>
              
              <div className="card-body p-4">
                <div onSubmit={handleSubmit}>
                  <div className="row g-4">
                  
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-tags me-2 text-primary"></i>Category
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-2">
                          <i className="bi bi-tag text-primary"></i>
                        </span>
                        <select
                          className={`form-select border-2 ${errors.categoryID ? "is-invalid" : ""}`}
                          name="categoryID"
                          value={formData.categoryID}
                          onChange={handleChange}
                        >
                          <option value="">Select category</option>
                          {categories.map((cat) => (
                            <option key={cat.categoryID} value={cat.categoryID}>
                              {cat.title}
                            </option>
                          ))}
                        </select>
                        {errors.categoryID && <div className="invalid-feedback">{errors.categoryID}</div>}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-arrow-up-down me-2 text-success"></i>Type
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-2">
                          <i className={`bi ${formData.type === 'INCOME' ? 'bi-arrow-up text-success' : 'bi-arrow-down text-danger'}`}></i>
                        </span>
                        <select
                          className={`form-select border-2 ${errors.type ? "is-invalid" : ""}`}
                          name="type"
                          value={formData.type}
                          onChange={handleChange}
                        >
                          <option value="INCOME">💰 Income</option>
                          <option value="EXPENSE">💸 Expense</option>
                        </select>
                        {errors.type && <div className="invalid-feedback">{errors.type}</div>}
                      </div>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-file-text me-2 text-info"></i>Description
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-2">
                          <i className="bi bi-pencil text-info"></i>
                        </span>
                        <input
                          type="text"
                          className={`form-control border-2 ${errors.description ? "is-invalid" : ""}`}
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          maxLength={255}
                          placeholder="Enter transaction description..."
                        />
                        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                      </div>
                      <div className="form-text">
                        <small className="text-muted">
                          {formData.description.length}/255 characters
                        </small>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-currency-dollar me-2 text-warning"></i>Amount
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-2 fw-bold text-warning">
                          $
                        </span>
                        <input
                          type="number"
                          className={`form-control border-2 ${errors.amount ? "is-invalid" : ""}`}
                          name="amount"
                          value={formData.amount}
                          onChange={handleChange}
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                        />
                        {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">
                        <i className="bi bi-calendar-event me-2 text-danger"></i>Date
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-2">
                          <i className="bi bi-calendar3 text-danger"></i>
                        </span>
                        <DatePicker
                          className={`form-control border-2 ${errors.date ? "is-invalid" : ""}`}
                          selected={formData.date}
                          onChange={(d) => setFormData({ ...formData, date: d })}
                          dateFormat="dd-MM-yyyy"
                          placeholderText="dd-mm-yyyy"
                          maxDate={new Date()}
                        />
                        {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                      </div>
                    </div>
                  </div>

                  <div className="row mt-5">
                    <div className="col-12">
                      <div className="d-grid gap-2">
                        <button 
                          type="submit" 
                          onClick={handleSubmit}
                          className="btn btn-primary btn-lg shadow-sm"
                          style={{
                            background: 'linear-gradient(135deg, #0d6efd, #6f42c1)',
                            border: 'none',
                            padding: '12px 0'
                          }}
                        >
                          <svg width="20" height="20" className="me-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                          </svg>
                          Add Transaction
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            
          </div>
        </div>
      </div>

      <style>{`
        body {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          min-height: 100vh;
        }
        
        .card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          border-radius: 15px;
        }
        
        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 1rem 2rem rgba(0,0,0,.15) !important;
        }
        
        .form-control:focus,
        .form-select:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
          transform: scale(1.01);
          transition: all 0.2s ease;
        }
        
        .input-group-text {
          transition: all 0.2s ease;
        }
        
        .form-control:focus + .input-group-text,
        .form-select:focus + .input-group-text,
        .input-group:focus-within .input-group-text {
          border-color: #0d6efd;
          background-color: rgba(13, 110, 253, 0.1);
        }
        
        .btn-primary {
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.5rem 1rem rgba(13, 110, 253, 0.3);
        }
        
        .alert {
          border-radius: 10px;
        }
        
        .card-header {
          border-radius: 15px 15px 0 0 !important;
        }
        
        .form-text {
          margin-top: 0.25rem;
        }
        
        @media (max-width: 768px) {
          .display-6 {
            font-size: 2rem;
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

export default AddTransaction;
