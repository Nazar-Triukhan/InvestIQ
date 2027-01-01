import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../../features/auth/useAuthStore";

function RestrictedRoute() {
    const uid = useAuthStore(state => state.uid);
    const isInitializing = useAuthStore(state => state.isInitializing);

    if (isInitializing) return null;

    return uid ? <Navigate to="/" replace /> : <Outlet />;
}

export default RestrictedRoute;