import { createContext, useState, useEffect } from "react";
import {jwtDecode} from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [role, setRole] = useState(null);
    const [accountID, setAccountID] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setRole(decoded.role || null);
                setAccountID(decoded.accountID || null);
            } catch (e) {
                console.error("Invalid token", e);
                setRole(null);
                setAccountID(null);
            }
        }
    }, []);

    return (
        <AuthContext.Provider value={{ role, setRole, accountID, setAccountID }}>
            {children}
        </AuthContext.Provider>
    );
};