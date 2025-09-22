import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../utils/axiosConfig";
import { FaTrash, FaEdit } from "react-icons/fa";
import DatePicker from "react-datepicker";

function TransactionPage() {
  const { accountID } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [formData, setFormData] = useState({
    description: "",
    amount: 0,
    type: "INCOME",
    date: "",
    category: null,
  });

  const formatDate = (isoDate) => {
    if (!isoDate) return "";
    const d = new Date(isoDate);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const parseDateForInput = (isoDate) => {
    if (!isoDate) return "";
    return isoDate.split("T")[0];
  };

  const fetchTransactions = async () => {
    if (!accountID) return;
    try {
      const res = await api.get(`/transaction/account/${accountID}`);
      const transactionsArray = Array.isArray(res.data) ? res.data : [];
      const formatted = transactionsArray.map((t) => ({
        ...t,
        date: t.date ? t.date.split("T")[0] : "",
      }));
      setTransactions(formatted);
    } catch (err) {
      console.error("Error loading transactions:", err);
      setTransactions([]);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/category");
      setCategories(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error loading category:", err);
      setCategories([]);
    }
  };

  useEffect(() => {
    if (accountID) {
      fetchTransactions();
      fetchCategories();
    }
  }, [accountID]);

  const handleDelete = async (transactionID) => {
    try {
      await api.delete(`/transaction/delete/${transactionID}`);
      setTransactions((prev) =>
        prev.filter((t) => t.transactionID !== transactionID)
      );
    } catch (err) {
      console.error("Error deleting transactions:", err);
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction);
    setFormData({
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type,
      date: parseDateForInput(transaction.date),
      category: transaction.category || null,
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === "categoryID") {
      const selected = categories.find((c) => c.categoryID === parseInt(value));
      setFormData((prev) => ({ ...prev, category: selected }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingTransaction || !formData.category) return;

    const updatedTransaction = {
      transactionID: editingTransaction.transactionID,
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: formData.date,
      account: { accountID },
      category: formData.category,
    };

    try {
      await api.put(
        `/transaction/update/${editingTransaction.transactionID}`,
        updatedTransaction
      );
      setTransactions((prev) =>
        prev.map((t) =>
          t.transactionID === editingTransaction.transactionID
            ? updatedTransaction
            : t
        )
      );
      setEditingTransaction(null);
    } catch (err) {
      console.error("Error updating transactions:", err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-fluid px-4 py-5">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div>
                <h2 className="text-primary fw-bold mb-1">
                  <i className="bi bi-list-ul me-2"></i>
                  All transactions
                </h2>
                <p className="text-muted mb-0">
                  View and manage all transactions
                </p>
              </div>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-header bg-primary text-white py-3">
                <h5 className="card-title mb-0">
                  <i className="bi bi-table me-2"></i>
                  Transaction list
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
                          <i className="bi bi-card-text me-1"></i>Description
                        </th>
                        <th className="text-center fw-semibold">
                          <i className="bi bi-currency-dollar me-1"></i>Amount
                        </th>
                        <th className="text-center fw-semibold">
                          <i className="bi bi-tag me-1"></i>Type
                        </th>
                        <th className="text-center fw-semibold">
                          <i className="bi bi-calendar-date me-1"></i>Date
                        </th>
                        <th className="text-center fw-semibold">
                          <i className="bi bi-bookmark me-1"></i>Category
                        </th>
                        <th className="text-center fw-semibold">
                          <i className="bi bi-gear me-1"></i>Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((t, index) => (
                        <tr key={t.transactionID} className="align-middle">
                          <td className="text-center">
                            <span className="badge bg-light text-dark fw-bold">
                              {index + 1}
                            </span>
                          </td>
                          <td>
                            <div className="fw-medium text-dark">
                              {t.description}
                            </div>
                          </td>
                          <td className="text-center">
                            <span
                              className={`fw-bold ${
                                t.type === "INCOME"
                                  ? "text-success"
                                  : "text-danger"
                              }`}
                            >
                              {t.type === "INCOME" ? "+" : "-"}
                              {Math.abs(t.amount).toLocaleString()} $
                            </span>
                          </td>
                          <td className="text-center">
                            <span className="badge bg-light text-dark border border-secondary border-opacity-30">
                              <i
                                className={`bi ${
                                  t.type === "INCOME"
                                    ? "bi-arrow-down-circle"
                                    : "bi-arrow-up-circle"
                                } me-1`}
                              ></i>
                              {t.type}
                            </span>
                          </td>
                          <td className="text-center">
                            <span className="text-muted fw-medium">
                              <i className="bi bi-calendar3 me-1"></i>
                              {formatDate(t.date)}
                            </span>
                          </td>
                          <td className="text-center">
                            <span className="badge bg-light text-dark border border-secondary border-opacity-30">
                              <i className="bi bi-tag-fill me-1"></i>
                              {t.category?.title}
                            </span>
                          </td>
                          <td className="text-center">
                            <div className="btn-group" role="group">
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => handleEditClick(t)}
                                title="Uredi transakciju"
                              >
                                <FaEdit className="me-1" />
                                Edit
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => handleDelete(t.transactionID)}
                                title="Obriši transakciju"
                              >
                                <FaTrash className="me-1" />
                                Delete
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

            {editingTransaction && (
              <div
                className="modal show d-block"
                tabIndex="-1"
                style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
              >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                  <div className="modal-content border-0 shadow-lg">
                    <div className="modal-header bg-primary text-white">
                      <h5 className="modal-title fw-bold">
                        <i className="bi bi-pencil-square me-2"></i>
                        Edit transaction
                      </h5>
                      <button
                        type="button"
                        className="btn-close btn-close-white"
                        onClick={() => setEditingTransaction(null)}
                      ></button>
                    </div>
                    <form onSubmit={handleUpdateSubmit}>
                      <div className="modal-body p-4">
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label fw-semibold">
                                <i className="bi bi-card-text me-1 text-primary"></i>
                                Transaction description
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-lg"
                                name="description"
                                value={formData.description}
                                onChange={handleFormChange}
                                placeholder="Description"
                                required
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label fw-semibold">
                                <i className="bi bi-currency-dollar me-1 text-primary"></i>
                                Amount
                              </label>
                              <input
                                type="number"
                                className="form-control form-control-lg"
                                name="amount"
                                value={formData.amount}
                                onChange={handleFormChange}
                                placeholder="0.00"
                                step="0.01"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label fw-semibold">
                                <i className="bi bi-tag me-1 text-primary"></i>
                                Type
                              </label>
                              <select
                                className="form-select form-select-lg"
                                name="type"
                                value={formData.type}
                                onChange={handleFormChange}
                                required
                              >
                                <option value="INCOME">💰 INCOME</option>
                                <option value="EXPENSE">💸 EXPENSE</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label fw-semibold">
                                <i className="bi bi-calendar-date me-1 text-primary"></i>
                                Transaction date
                              </label>
                              <DatePicker
                                className="form-control form-control-lg"
                                selected={formData.date} 
                                onChange={(date) =>
                                  setFormData({ ...formData, date: date })}
                                dateFormat="dd-MM-yyyy"
                                placeholderText="dd-mm-yyyy"
                                maxDate={new Date()}
                                popperPlacement="bottom-start"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            <i className="bi bi-bookmark me-1 text-primary"></i>
                            Category
                          </label>
                          <select
                            className="form-select form-select-lg"
                            name="categoryID"
                            value={formData.category?.categoryID || ""}
                            onChange={handleFormChange}
                            required
                          >
                            <option value="">Izaberite kategoriju...</option>
                            {categories.map((cat) => (
                              <option
                                key={cat.categoryID}
                                value={cat.categoryID}
                              >
                                {cat.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="modal-footer bg-light">
                        <button
                          type="button"
                          className="btn btn-outline-secondary px-4"
                          onClick={() => setEditingTransaction(null)}
                        >
                          <i className="bi bi-x-circle me-1"></i>
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary px-4">
                          <i className="bi bi-check-circle me-1"></i>
                          Save changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default TransactionPage;
