import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { getUser } from "./redux/slice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import ROUTES from "./utils/routes";

const PrivateRoutes = () => {
  const dispatch = useDispatch();
  const { isLoggedIn, isAuthChecking } = useSelector((state) => state?.login);

  useEffect(() => {
    if (isLoggedIn) {
      const id = localStorage.getItem("userID");
      if (id) {
        dispatch(getUser(id));
      }
    }
  }, [dispatch, isLoggedIn]);

  if (isAuthChecking) {
    return null;
  }

  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to={ROUTES.HOME} replace />
  );
};

export default PrivateRoutes;
