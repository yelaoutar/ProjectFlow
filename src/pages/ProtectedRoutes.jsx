import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../store/authContext";
export default function PrivateRoute({ children }) {
    const { isAuthenticated } = useContext(AuthContext);

    return isAuthenticated ? children : <Navigate to="/login" replace />;
}
