import { useEffect, useState } from "react";
import api from "../utils/axiosConfig";
import Navbar from "../components/Navbar";

function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ title: "" });
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = () => {
    api
      .get("/category")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (categoryID) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    api
      .delete(`/category/delete/${categoryID}`)
      .then(() => setCategories((prev) => prev.filter((c) => c.categoryID !== categoryID)))
      .catch((err) => console.error(err));
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError("Category name is required.");
      return false;
    }
    if (formData.title.length > 30) {
      setError("Maximum is 30 characters.");
      return false;
    }
    const exists = categories.some(
      (c) =>
        c.title.toLowerCase() === formData.title.toLowerCase() &&
        c.categoryID !== (editingCategory ? editingCategory.categoryID : null)
    );
    if (exists) {
      setError("Category name must be unique.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingCategory) {
      api
        .put(`/category/update/${editingCategory.categoryID}`, formData)
        .then((res) => {
          setCategories((prev) =>
            prev.map((c) =>
              c.categoryID === res.data.categoryID ? res.data : c
            )
          );
          resetForm();
        })
        .catch((err) => console.error(err));
    } else {
      api
        .post("/category/add", formData)
        .then((res) => {
          setCategories((prev) => [...prev, res.data]);
          resetForm();
        })
        .catch((err) => console.error(err));
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({ title: category.title });
    setShowForm(true);
  };

  const resetForm = () => {
    setEditingCategory(null);
    setFormData({ title: "" });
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
                <i className="bi bi-tags me-2"></i>
                Admin Panel - Category management
              </h2>
              <p className="text-muted mb-0">Add, edit or delete category</p>
            </div>
            <div className="d-flex align-items-center gap-3">
              {!showForm && (
                <button
                  className="btn btn-success btn-lg px-4 fw-semibold"
                  onClick={() => setShowForm(true)}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Add category
                </button>
              )}
            </div>
          </div>

          {showForm && (
            <div className="card shadow border-0 mb-4">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className={`bi ${editingCategory ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                  {editingCategory ? "Edit category" : "Add new category"}
                </h5>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row align-items-end">
                    <div className="col-md-8">
                      <label className="form-label fw-semibold">
                        <i className="bi bi-tag me-1 text-primary"></i>
                        Category title
                      </label>
                      <input
                        type="text"
                        placeholder="Enter category title (max 30 characters)"
                        value={formData.title}
                        maxLength={30}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className={`form-control form-control-lg ${error ? "is-invalid" : ""}`}
                        required
                      />
                      {error && <div className="invalid-feedback">{error}</div>}
                      <div className="form-text">
                        <i className="bi bi-info-circle me-1"></i>
                        Maximum 30 characters ({formData.title.length}/30)
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="d-flex gap-2 justify-content-md-end">
                        <button type="submit" className="btn btn-primary px-4 fw-semibold">
                          <i className={`bi ${editingCategory ? 'bi-check-circle' : 'bi-plus-circle'} me-1`}></i>
                          {editingCategory ? "Update" : "Add"}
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
                All categories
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
                        <i className="bi bi-tag me-1"></i>
                        Category title
                      </th>
                      <th className="text-center fw-semibold" style={{ width: "200px" }}>
                        <i className="bi bi-gear me-1"></i>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category,index) => (
                      <tr key={category.categoryID} className="align-middle">
                        <td className="text-center">
                          <span className="badge bg-light text-dark fw-bold fs-6">
                            {index+1}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                              <i className="bi bi-bookmark-fill text-primary"></i>
                            </div>
                            <div>
                              <span className="fw-bold text-dark fs-5">
                                {category.title}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-outline-warning btn-sm px-3"
                              onClick={() => handleEdit(category)}
                              title="Edit category"
                            >
                              <i className="bi bi-pencil me-1"></i>
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm px-3"
                              onClick={() => handleDelete(category.categoryID)}
                              title="Delete category"
                            >
                              <i className="bi bi-trash me-1"></i>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {categories.length === 0 && (
                      <tr>
                        <td colSpan="3" className="text-center py-5">
                          <div className="text-muted">
                            <i className="bi bi-inbox display-4 d-block mb-3 text-muted opacity-50"></i>
                            <h5 className="text-muted mb-2">No defined category</h5>
                            <p className="mb-0">Add a new category by clicking the "Add Category" button</p>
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

export default CategoryPage;
