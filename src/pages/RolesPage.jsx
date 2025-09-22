import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";

function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({ roleName: "" });
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = () => {
    api
      .get("/role")
      .then((res) => setRoles(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (roleID) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;
    api
      .delete(`/role/delete/${roleID}`)
      .then(() => setRoles((prev) => prev.filter((r) => r.roleID !== roleID)))
      .catch((err) => console.error(err));
  };

  const validateForm = () => {
    if (!formData.roleName.trim()) {
      setError("Role name is required.");
      return false;
    }
    if (formData.roleName.length > 10) {
      setError("Maximum length is 10 characters.");
      return false;
    }
    const exists = roles.some(
      (r) =>
        r.roleName.toLowerCase() === formData.roleName.toLowerCase() &&
        r.roleID !== (editingRole ? editingRole.roleID : null)
    );
    if (exists) {
      setError("Role name must be unique.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editingRole) {
      api
        .put(`/role/update/${editingRole.roleID}`, formData)
        .then((res) => {
          setRoles((prev) =>
            prev.map((r) =>
              r.roleID === res.data.roleID ? res.data : r
            )
          );
          resetForm();
        })
        .catch((err) => console.error(err));
    } else {
      api
        .post("/role/add", formData)
        .then((res) => {
          setRoles((prev) => [...prev, res.data]);
          resetForm();
        })
        .catch((err) => console.error(err));
    }
  };

  const handleEdit = (role) => {
    setEditingRole(role);
    setFormData({ roleName: role.roleName });
    setShowForm(true);
  };

  const resetForm = () => {
    setEditingRole(null);
    setFormData({ roleName: "" });
    setError("");
    setShowForm(false);
  };

  return (
  <>
    <Navbar />
    <div className="container-fluid px-4 py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          
          <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
              <h2 className="text-primary fw-bold mb-1">
                <i className="bi bi-shield-lock me-2"></i>
                Admin Panel - Role management
              </h2>
              <p className="text-muted mb-0">Add, update or delete roles</p>
            </div>
            <div className="d-flex align-items-center gap-3">
              {!showForm && (
                <button
                  className="btn btn-success btn-lg px-4 fw-semibold"
                  onClick={() => setShowForm(true)}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Add role
                </button>
              )}
            </div>
          </div>

          {showForm && (
            <div className="card shadow border-0 mb-4">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className={`bi ${editingRole ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                  {editingRole ? "Edit role" : "Add new role"}
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row align-items-end">
                    <div className="col-md-8">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-person-badge me-1 text-primary"></i>
                        Role name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter role name (max 10 characters)"
                        value={formData.roleName}
                        maxLength={10}
                        onChange={(e) =>
                          setFormData({ ...formData, roleName: e.target.value })
                        }
                        className={`form-control form-control-lg ${error ? "is-invalid" : ""}`}
                        required
                      />
                      {error && <div className="invalid-feedback">{error}</div>}
                      <div className="form-text">
                        <i className="bi bi-info-circle me-1"></i>
                        Maximum 10 characters ({formData.roleName.length}/10)
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="d-flex gap-2 justify-content-md-end">
                        <button type="submit" className="btn btn-primary px-4 fw-semibold">
                          <i className={`bi ${editingRole ? 'bi-check-circle' : 'bi-plus-circle'} me-1`}></i>
                          {editingRole ? "Update" : "Add"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary px-4"
                          onClick={resetForm}
                        >
                          <i className="bi bi-x-circle me-1"></i>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="card-title mb-0">
                <i className="bi bi-list me-2"></i>
                All roles
              </h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover table-striped mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th className="text-center fw-semibold">
                        <i className="bi bi-hash me-1"></i>
                        
                      </th>
                      <th className="fw-semibold">
                        <i className="bi bi-person-badge me-1"></i>
                        Role name
                      </th>
                      <th className="text-center fw-semibold">
                        <i className="bi bi-gear me-1"></i>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map((role,index) => (
                      <tr key={role.roleID} className="align-middle">
                        <td className="text-center">
                          <span className="badge bg-light text-dark fw-bold fs-6">
                            {index+1}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                              <i className="bi bi-person-fill text-primary"></i>
                            </div>
                            <div>
                              <span className="fw-bold text-dark fs-5">
                                {role.roleName}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-outline-warning btn-sm px-3"
                              onClick={() => handleEdit(role)}
                              title="Edit role"
                            >
                              <i className="bi bi-pencil me-1"></i>
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm px-3"
                              onClick={() => handleDelete(role.roleID)}
                              title="Delete role"
                            >
                              <i className="bi bi-trash me-1"></i>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {roles.length === 0 && (
                      <tr>
                        <td colSpan="3" className="text-center py-5">
                          <div className="text-muted">
                            <i className="bi bi-inbox display-4 d-block mb-3 text-muted opacity-50"></i>
                            <h5 className="text-muted mb-2">No roles defined</h5>
                            <p className="mb-0">Add a new role by clicking the "Add Role" button</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);
}

export default RolesPage;
