import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useConnection } from "../../context/connected_context";
import { useCallback, useEffect } from "react";
import { useAccount } from "wagmi";
import NavBar from "./navbar";

const ProtectedRoute = () => {
  const { isConnected } = useAccount();
  const { user } = useConnection();

  if (!isConnected || !user) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <NavBar />
      <Outlet />
    </>
  );
};

export default ProtectedRoute;
