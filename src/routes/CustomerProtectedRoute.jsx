
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useCustomerAuth } from "../context/useCustomerAuth";

export default function CustomerProtectedRoute() {
    const { customer, loading, authError, refreshCustomer } =
        useCustomerAuth();

    const location = useLocation();

    if (loading) {
        return <p>Checking customer session...</p>;
    }

    if (authError) {
        return (
            <div role="alert">
                <p>Unable to verify your customer session.</p>
                <button onClick={() => refreshCustomer().catch(() => { })}>
                    Retry
                </button>
            </div>
        );
    }

    if (!customer) {
        return (
            <Navigate
                to="/login?role=customer"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
}
