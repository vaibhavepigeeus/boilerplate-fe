import { Navigate, Outlet } from "react-router-dom";
import ROUTES from "./utils/routes";
import { useSelector } from "react-redux";

const PublicRoutes = () => {
  const { isLoggedIn, isAuthChecking } = useSelector((state) => state?.login);

  if (isAuthChecking) {
    return null;
  }

  return isLoggedIn ? (
    <Navigate to={ROUTES.DOCUMENT_REPOSITORY} replace />
  ) : (
    <Outlet />
  );
};

export default PublicRoutes;
