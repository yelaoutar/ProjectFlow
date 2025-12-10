import { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../store/authContext";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../store/profile";
import { setProjects } from "../store/projects";
import getProjects from "../api/getProjects";
import getProfile from "../api/getProfile";


export default function PrivateRoute({ children }) {
    const { isAuthenticated, token } = useContext(AuthContext);
    const dispatch = useDispatch();
    const refreshKey = useSelector((state) => state.projects.refreshKey);

    useEffect(() => {
        if (!token) return;

        const fetchData = async () => {
            const startTime = Date.now();
            const minLoadingTime = 800; // Minimum loading time in ms

            try {
                const data = await getProfile(token);
                dispatch(setProfile.setProfile(data.data));
                const projects = await getProjects(token);

                // Ensure minimum loading time for better UX
                const elapsedTime = Date.now() - startTime;
                if (elapsedTime < minLoadingTime) {
                    await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsedTime));
                }

                dispatch(setProjects.setProjects(projects.data));
            }
            catch (error) {
                console.log(error);
                dispatch(setProjects.setLoading(false));
            }
        }
        fetchData();
    }, [token, dispatch, refreshKey]);

    return isAuthenticated ? children : <Navigate to="/login" replace />;
}
