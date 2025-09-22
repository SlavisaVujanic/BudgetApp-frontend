import axios from "axios";

const api = axios.create({ 
  baseURL: "http://localhost:8080" 
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && !config.url.includes("/login")) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {

    const isLoginRequest = error.config?.url?.includes("/login");
    
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
  
      if (isLoginRequest) {
        console.log("Login failed, staying on login page");
        return Promise.reject(error);
      }
      
      console.log("Session expired, redirecting...");
      localStorage.removeItem("token");
      window.location.href = "/session-expired";
    }
    
    return Promise.reject(error);
  }
);

export default api;