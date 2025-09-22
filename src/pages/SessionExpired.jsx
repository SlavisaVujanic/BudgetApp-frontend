import { logout } from "../utils/logout";

function SessionExpired() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4 p-md-5 text-center" style={{ maxWidth: "400px", borderRadius: "1.5rem" }}>
        <div className="mb-4">
          <span className="display-4 text-danger">
            &#9888; 
          </span>
        </div>
        <h1 className="h3 mb-3 fw-bold text-danger">Session Expired</h1>
        <p className="text-secondary mb-4">
          Your session has expired due to inactivity. Please log in again to continue.
        </p>
        <button
          onClick={logout}
          className="btn btn-danger btn-lg w-100 shadow-sm"
        >
          OK
        </button>
      </div>
    </div>
  );
}

export default SessionExpired;
