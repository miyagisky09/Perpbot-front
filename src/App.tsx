import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import LoadingSpinner from "./components/loadingSpinner";
import NotFoundRedirect from "./pages/notfound";
import CreateWallet from "./pages/create_wallet";
import Dashboard from "./pages/dashboard";
import ProtectedRoute from "./components/shared/protected_routes";
import ReferralProgram from "./pages/referral-program";

const App = () => {
  return (
    <BrowserRouter>
      <LoadingSpinner />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create_wallet" element={<CreateWallet />} />
        <Route path="*" element={<NotFoundRedirect />} />


        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/referral-program" element={<ReferralProgram />} />
          <Route path="*" element={<NotFoundRedirect />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
