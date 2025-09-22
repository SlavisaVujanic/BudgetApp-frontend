import { Link } from "react-router-dom";

function ForbiddenPage() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg text-center p-4" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h1 className="display-1 fw-bold text-danger">403</h1>
          <h2 className="h4 fw-semibold text-dark mb-3">Forbidden</h2>
          <p className="text-muted mb-4">
            You don't have permission to access this page.
          </p>
          <Link to="/" className="btn btn-danger px-4 py-2">
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForbiddenPage;
