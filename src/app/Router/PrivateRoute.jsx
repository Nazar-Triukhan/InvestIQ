import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../../features/auth/useAuthStore";

function PrivateRoute() {
    const uid = useAuthStore(state => state.uid);
    const isInitializing = useAuthStore(state => state.isInitializing);

    if (isInitializing) return null;

    return uid ? <Outlet /> : <Navigate to="/register" replace />;
}

export default PrivateRoute;