import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roles }) {

    // Get user from localStorage
    const user = JSON.parse(
        localStorage.getItem("user")
    );


    // Check if user is logged in
    if (!user) {

        return <Navigate to="/" />;

    }


    // Check role permission
    if (roles && !roles.includes(user.role)) {

        return <Navigate to="/dashboard" />;

    }


    // Allow access
    return children;

}


export default ProtectedRoute;