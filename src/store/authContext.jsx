import {
    createContext, useState, useEffect

} from "react";
import { jwtDecode } from 'jwt-decode';
export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);
    const login = (jwtToken) => {
        localStorage.setItem("token", jwtToken);
        setToken(jwtToken);
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setIsAuthenticated(false);
    };
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;

        const { exp } = jwtDecode(token);
        const now = Date.now() / 1000;

        const timeLeft = (exp - now) * 1000;

        if (timeLeft > 0) {
            const timer = setTimeout(() => {
                logout();
            }, timeLeft);

            return () => clearTimeout(timer);
        } else {
            logout();
        }
    }, [token]);




    return (
        <AuthContext.Provider value={{ token, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
