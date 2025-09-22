import React, { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../components/Navbar";

function AccountPage() {
  const [accounts, setAccounts] = useState([]);
  const [roles, setRoles] = useState([]);
  const [formData, setFormData] = useState({
    accountID: null,
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    role: "",
    createdAt: "",
  });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchAccounts();
    fetchRoles();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await api.get("/account");
      setAccounts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchRoles = async () => {
    try {
      const response = await api.get("/role");
      setRoles(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    } else if (formData.firstName.length > 100) {
      newErrors.firstName = "Maximum is 100 characters.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    } else if (formData.lastName.length > 100) {
      newErrors.lastName = "Maximum is 100 characters.";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    } else if (formData.username.length > 50) {
      newErrors.username = "Maximum is 50 characters.";
    } else {
      const exists = accounts.some(
        (a) =>
          a.username.toLowerCase() === formData.username.toLowerCase() &&
          a.accountID !== formData.accountID
      );
      if (exists) newErrors.username = "Username already exists.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (formData.email.length > 100) {
      newErrors.email = "Maximum is 100 characters.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Invalid email format.";
      }
      const exists = accounts.some(
        (a) =>
          a.email.toLowerCase() === formData.email.toLowerCase() &&
          a.accountID !== formData.accountID
      );
      if (exists) newErrors.email = "Email already exists.";
    }

    if (!formData.accountID) {
      if (!formData.password.trim()) {
        newErrors.password = "Password is required.";
      } else if (formData.password.length < 5) {
        newErrors.password = "Minimum is 5 characters.";
      }
    } else {
      if (formData.password && formData.password.length < 5) {
        newErrors.password = "Minimum is 5 characters.";
      }
    }

    if (!formData.role) {
      newErrors.role = "Role is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
        role: { roleID: formData.role },
      };

      if (formData.password && formData.password.trim() !== "") {
        payload.password = formData.password;
      }

      if (formData.accountID) {
        await api.put(`/account/update/${formData.accountID}`, payload);
      } else {
        payload.password = formData.password;
        await api.post("/account/add", payload);
      }

      setShowModal(false);
      resetForm();
      fetchAccounts();
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setFormData({
      accountID: null,
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      role: "",
      createdAt: "",
    });
    setErrors({});
  };

  const handleEdit = (account) => {
    setFormData({
      accountID: account.accountID,
      firstName: account.firstName,
      lastName: account.lastName,
      username: account.username,
      email: account.email,
      password: "",
      role: account.role?.roleID || "",
      createdAt: account.createdAt || "",
    });
    setErrors({});
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;
    try {
      await api.delete(`/account/delete/${id}`);
      fetchAccounts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddClick = () => {
    resetForm();
    setShowModal(true);
  };

  const handleCancel = () => {
    setShowModal(false);
    resetForm();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.includes("-")
      ? dateStr.split("-")
      : dateStr.split("/");
    if (year.length === 4) return `${day}-${month}-${year}`;
    return dateStr;
  };

return (
    <>
      <Navbar />
      <div className="container mt-4">

        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h1 className="display-6 fw-bold mb-2" 
                style={{
                  background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
              <i className="bi bi-people-fill me-3"></i>
              User Accounts
            </h1>
            <p className="text-muted mb-0">Manage user accounts and permissions</p>
          </div>
          
          <button 
            className="btn btn-lg shadow-sm border-0"
            style={{
              background: 'linear-gradient(45deg, #22c55e, #16a34a)',
              color: 'white',
              borderRadius: '12px',
              padding: '12px 24px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(34,197,94,0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }}
            onClick={handleAddClick}
          >
            <i className="bi bi-person-plus-fill me-2"></i>
            Add New Account
          </button>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{borderRadius: '15px'}}>
              <div className="card-body p-3 text-center">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                     style={{width: '50px', height: '50px'}}>
                  <i className="bi bi-people text-primary"></i>
                </div>
                <h6 className="text-muted mb-1">Total Users</h6>
                <h4 className="fw-bold text-primary">{accounts.length}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{borderRadius: '15px'}}>
              <div className="card-body p-3 text-center">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                     style={{width: '50px', height: '50px'}}>
                  <i className="bi bi-shield-check text-success"></i>
                </div>
                <h6 className="text-muted mb-1">Active Accounts</h6>
                <h4 className="fw-bold text-success">{accounts.length}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{borderRadius: '15px'}}>
              <div className="card-body p-3 text-center">
                <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                     style={{width: '50px', height: '50px'}}>
                  <i className="bi bi-person-badge text-info"></i>
                </div>
                <h6 className="text-muted mb-1">Admin Users</h6>
                <h4 className="fw-bold text-info">{accounts.filter(acc => acc.role?.roleName === 'ADMIN').length}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border-0 shadow-sm h-100" style={{borderRadius: '15px'}}>
              <div className="card-body p-3 text-center">
                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                     style={{width: '50px', height: '50px'}}>
                  <i className="bi bi-person text-warning"></i>
                </div>
                <h6 className="text-muted mb-1">Regular Users</h6>
                <h4 className="fw-bold text-warning">{accounts.filter(acc => acc.role?.roleName !== 'ADMIN').length}</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm" style={{borderRadius: '20px'}}>
          <div className="card-header bg-light border-0 py-3" 
               style={{borderRadius: '20px 20px 0 0'}}>
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-semibold text-dark">
                <i className="bi bi-table me-2 text-primary"></i>
                Account Details
              </h5>
              <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                {accounts.length} accounts
              </div>
            </div>
          </div>
          
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-hash me-1"></i>ID
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-person me-1"></i>First Name
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-person me-1"></i>Last Name
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-at me-1"></i>Username
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-envelope me-1"></i>Email
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-shield me-1"></i>Role
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted">
                      <i className="bi bi-calendar me-1"></i>Created
                    </th>
                    <th className="border-0 py-3 px-4 fw-semibold text-muted text-center">
                      <i className="bi bi-gear me-1"></i>Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((acc, index) => (
                    <tr key={acc.accountID} 
                        style={{
                          borderLeft: `4px solid ${acc.role?.roleName === 'ADMIN' ? '#3b82f6' : '#10b981'}`,
                          transition: 'all 0.2s ease'
                        }}
                        className="border-start-0">
                      <td className="py-3 px-4 fw-semibold text-primary">
                        {index+1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                               style={{width: '35px', height: '35px'}}>
                            <span className="text-primary fw-bold">
                              {acc.firstName?.charAt(0)?.toUpperCase()}
                            </span>
                          </div>
                          <span className="fw-medium">{acc.firstName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 fw-medium">{acc.lastName}</td>
                      <td className="py-3 px-4">
                        <span className="badge bg-light text-dark px-2 py-1 rounded-pill">
                          @{acc.username}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted">{acc.email}</td>
                      <td className="py-3 px-4">
                        <span className={`badge px-3 py-2 rounded-pill ${
                          acc.role?.roleName === 'ADMIN' 
                            ? 'bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25' 
                            : 'bg-success bg-opacity-10 text-success border border-success border-opacity-25'
                        }`}>
                          <i className={`bi ${acc.role?.roleName === 'ADMIN' ? 'bi-shield-fill-check' : 'bi-person-check'} me-1`}></i>
                          {acc.role?.roleName}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted">
                        <small>
                          <i className="bi bi-calendar3 me-1"></i>
                          {formatDate(acc.createdAt)}
                        </small>
                      </td>
                      <td className="py-3 px-4">
                        <div className="d-flex justify-content-center gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary border-0 shadow-sm"
                            style={{
                              borderRadius: '8px',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'translateY(-1px)';
                              e.target.style.background = 'linear-gradient(45deg, #3b82f6, #1d4ed8)';
                              e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'translateY(0)';
                              e.target.style.background = '';
                              e.target.style.color = '';
                            }}
                            onClick={() => handleEdit(acc)}
                            title="Edit Account"
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger border-0 shadow-sm"
                            style={{
                              borderRadius: '8px',
                              transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'translateY(-1px)';
                              e.target.style.background = 'linear-gradient(45deg, #ef4444, #dc2626)';
                              e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'translateY(0)';
                              e.target.style.background = '';
                              e.target.style.color = '';
                            }}
                            onClick={() => handleDelete(acc.accountID)}
                            title="Delete Account"
                          >
                            <i className="bi bi-trash3"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {showModal && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content border-0 shadow-lg" 
                   style={{borderRadius: '20px'}}>
                <div className="modal-header border-0 pb-0" 
                     style={{borderRadius: '20px 20px 0 0'}}>
                  <div>
                    <h4 className="modal-title fw-bold mb-1" 
                        style={{
                          background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent'
                        }}>
                      <i className={`bi ${formData.accountID ? 'bi-pencil-square' : 'bi-person-plus'} me-2`}></i>
                      {formData.accountID ? "Edit Account" : "Add New Account"}
                    </h4>
                    <p className="text-muted mb-0">
                      {formData.accountID ? "Update account information" : "Create a new user account"}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-close shadow-sm"
                    style={{
                      borderRadius: '50%',
                      padding: '8px',
                      background: 'rgba(0,0,0,0.05)'
                    }}
                    onClick={handleCancel}
                  ></button>
                </div>
                
                <div className="modal-body px-4 py-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      
                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-person me-1 text-primary"></i>
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          className={`form-control shadow-sm border-0 bg-light ${
                            errors.firstName ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={handleChange}
                        />
                        {errors.firstName && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.firstName}
                          </div>
                        )}
                      </div>
                      
                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-person me-1 text-primary"></i>
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          className={`form-control shadow-sm border-0 bg-light ${
                            errors.lastName ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={handleChange}
                        />
                        {errors.lastName && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.lastName}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="row g-3 mt-2">
                     
                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-at me-1 text-primary"></i>
                          Username
                        </label>
                        <input
                          type="text"
                          name="username"
                          className={`form-control shadow-sm border-0 bg-light ${
                            errors.username ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter username"
                          value={formData.username}
                          onChange={handleChange}
                        />
                        {errors.username && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.username}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-envelope me-1 text-primary"></i>
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          className={`form-control shadow-sm border-0 bg-light ${
                            errors.email ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.email}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="row g-3 mt-2">
                    
                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-lock me-1 text-primary"></i>
                          {formData.accountID ? "New Password (optional)" : "Password"}
                        </label>
                        <input
                          type="password"
                          name="password"
                          className={`form-control shadow-sm border-0 bg-light ${
                            errors.password ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          placeholder={formData.accountID ? "Leave blank to keep current" : "Enter password"}
                          value={formData.password}
                          onChange={handleChange}
                        />
                        {errors.password && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.password}
                          </div>
                        )}
                        {!formData.accountID && (
                          <div className="form-text">
                            <i className="bi bi-info-circle me-1"></i>
                            Minimum 5 characters required
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold text-dark">
                          <i className="bi bi-shield me-1 text-primary"></i>
                          User Role
                        </label>
                        <select
                          name="role"
                          className={`form-select shadow-sm border-0 bg-light ${
                            errors.role ? "is-invalid" : ""
                          }`}
                          style={{
                            borderRadius: '10px',
                            padding: '12px 16px',
                            fontSize: '1rem'
                          }}
                          value={formData.role}
                          onChange={handleChange}
                        >
                          <option value="">Select a role</option>
                          {roles.map((r) => (
                            <option key={r.roleID} value={r.roleID}>
                              {r.roleName === 'ADMIN' ? '🛡️ ' : '👤 '}{r.roleName}
                            </option>
                          ))}
                        </select>
                        {errors.role && (
                          <div className="invalid-feedback d-flex align-items-center">
                            <i className="bi bi-exclamation-circle me-1"></i>
                            {errors.role}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-3 mt-4 pt-3 border-top">
                      <button 
                        type="button" 
                        className="btn btn-light shadow-sm px-4 py-2"
                        style={{
                          borderRadius: '10px',
                          border: '1px solid rgba(0,0,0,0.1)'
                        }}
                        onClick={handleCancel}
                      >
                        <i className="bi bi-x-lg me-1"></i>
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="btn shadow-sm px-4 py-2"
                        style={{
                          background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '10px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-1px)';
                          e.target.style.boxShadow = '0 8px 25px rgba(79,70,229,0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                        }}
                      >
                        <i className={`bi ${formData.accountID ? 'bi-check-lg' : 'bi-plus-lg'} me-1`}></i>
                        {formData.accountID ? "Update Account" : "Create Account"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default AccountPage;
