import { useState } from "react";
import { useContext } from "react";
import {useNavigate} from 'react-router-dom';
import api from '../utils/axiosConfig';
import { AuthContext } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";
import "bootstrap/dist/css/bootstrap.min.css";

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError]= useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const { setRole, setAccountID } = useContext(AuthContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(''); 
        setIsLoading(true); 

        try {
            const response = await api.post('/login', {username, password});
            const {token} = response.data;

            localStorage.setItem('token', token);

            const decoded = jwtDecode(token);
            setRole(decoded.role);
            setAccountID(decoded.accountID);

            navigate('/');
        } catch(err) {
            console.error('Login error: ', err);
            
            if (err.response) {
                
                const status = err.response.status;
                const serverMessage = err.response.data?.message || err.response.data?.error;
                
                console.log('Error status:', status);
                console.log('Server message:', serverMessage);

                if (status === 401 || status === 404 || status === 400) {
                    setError('Invalid Username or Password');
                } else if (status >= 500) {
                    setError('Server error. Please try again later.');
                } else {
                    setError('Invalid Username or Password');
                }
            } else if (err.request) {
               
                setError('Network error. Please check your connection.');
            } else {
                
                setError('Invalid Username or Password');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center" 
             style={{
               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
             }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5 col-xl-4">
                        <div className="card border-0 shadow-lg" style={{borderRadius: '20px'}}>
                            <div className="card-body p-5">
                                <div className="text-center mb-5">
                                    <div className="position-relative d-inline-block mb-4">
                                        <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center shadow-lg" 
                                             style={{
                                               width: '80px', 
                                               height: '80px',
                                               background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                                               border: '4px solid rgba(255,255,255,0.2)'
                                             }}>
                                            <i className="bi bi-wallet2 text-white" style={{fontSize: '2rem'}}></i>
                                        </div>
                                        <div className="position-absolute top-0 start-0 w-100 h-100 rounded-circle"
                                             style={{
                                               background: 'linear-gradient(45deg, rgba(79,70,229,0.2), rgba(124,58,237,0.2))',
                                               animation: 'pulse 2s infinite'
                                             }}>
                                        </div>
                                    </div>
                                    
                                    <h1 className="fw-bold mb-5" 
                                        style={{
                                          background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                                          WebkitBackgroundClip: 'text',
                                          WebkitTextFillColor: 'transparent',
                                          fontSize: '2.5rem'
                                        }}>
                                        BudgetApp
                                    </h1>
                                    
                                    <div className="d-inline-block px-3 py-1 rounded-pill mb-3"
                                         style={{
                                           background: 'linear-gradient(45deg, rgba(79,70,229,0.1), rgba(124,58,237,0.1))',
                                           border: '1px solid rgba(79,70,229,0.2)'
                                         }}>
                                        <p className="text-primary mb-0 fw-medium">
                                            <i className="bi bi-graph-up me-1"></i>
                                            Manage your budget
                                        </p>
                                    </div>
                                </div>

                                {error && (
                                    <div className="alert alert-danger border-0 rounded-3 mb-4" 
                                         style={{
                                           background: 'linear-gradient(45deg, rgba(220,53,69,0.1), rgba(220,53,69,0.05))',
                                           borderLeft: '4px solid #dc3545'
                                         }}>
                                        <i className="bi bi-exclamation-triangle-fill me-2 text-danger"></i>
                                        <span className="text-danger fw-medium">{error}</span>
                                    </div>
                                )}

                                <form onSubmit={handleLogin}>
                                    <div className="mb-4">
                                        <label htmlFor="username" className="form-label fw-semibold text-dark">
                                            Username
                                        </label>
                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text border-0 bg-light">
                                                <i className="bi bi-person text-primary"></i>
                                            </span>
                                            <input
                                                id="username"
                                                type="text"
                                                className="form-control border-0 bg-light shadow-sm"
                                                placeholder="Enter your username"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                                required
                                                disabled={isLoading}
                                                style={{
                                                  borderRadius: '0 10px 10px 0',
                                                  fontSize: '1.1rem'
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-5">
                                        <label htmlFor="password" className="form-label fw-semibold text-dark">
                                            Password
                                        </label>
                                        <div className="input-group input-group-lg">
                                            <span className="input-group-text border-0 bg-light">
                                                <i className="bi bi-lock text-primary"></i>
                                            </span>
                                            <input
                                                id="password"
                                                type="password"
                                                className="form-control border-0 bg-light shadow-sm"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                                disabled={isLoading}
                                                style={{
                                                  borderRadius: '0 10px 10px 0',
                                                  fontSize: '1.1rem'
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" 
                                            className="btn btn-lg w-100 py-3 fw-semibold text-white border-0 shadow-lg"
                                            disabled={isLoading}
                                            style={{
                                              background: isLoading 
                                                ? 'linear-gradient(45deg, #9ca3af, #6b7280)' 
                                                : 'linear-gradient(45deg, #4f46e5, #7c3aed)',
                                              borderRadius: '12px',
                                              fontSize: '1.1rem',
                                              transition: 'all 0.3s ease',
                                              transform: 'translateY(0)',
                                              cursor: isLoading ? 'not-allowed' : 'pointer'
                                            }}
                                            onMouseEnter={(e) => {
                                              if (!isLoading) {
                                                e.target.style.transform = 'translateY(-2px)';
                                                e.target.style.boxShadow = '0 8px 25px rgba(79,70,229,0.3)';
                                              }
                                            }}
                                            onMouseLeave={(e) => {
                                              if (!isLoading) {
                                                e.target.style.transform = 'translateY(0)';
                                                e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                                              }
                                            }}>
                                        {isLoading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Signing in...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                                Sign In to BudgetApp
                                            </>
                                        )}
                                    </button>
                                </form>
                                
                                <div className="text-center mt-4">
                                    <small className="text-muted">
                                        Secure login • Your financial data is protected
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <style>{`
              @keyframes pulse {
                0% {
                  transform: scale(1);
                  opacity: 1;
                }
                50% {
                  transform: scale(1.1);
                  opacity: 0.7;
                }
                100% {
                  transform: scale(1);
                  opacity: 1;
                }
              }
            `}</style>
        </div>
    )
}

export default LoginPage;