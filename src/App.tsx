import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";

// Pages
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ForgetPassword from "./pages/ForgetPassword/ForgetPassword";
import ResetPassword from "./pages/ForgetPassword/RessetPassword";
import BlockchainDashboard from "./pages/BlockchainDashboard/BlockchainDashboard";
import Dashboard from "./pages/Dashboard/Dashboard";
import LandingPage from "./pages/LandingPage";
import MarketPage from "./pages/MarketPage/MarketPage";
import CoinHealth from "./pages/Health/HealthDashboard";
import Loader from "./components/Loader/Loader";
import HealthDashboard from "./pages/Health/HealthDashboard";

const Layout: React.FC = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // Loader logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // show loader for 1.5s
    return () => clearTimeout(timer);
  }, []);

  // Paths without header (future-proof if you add header)
  const hideHeaderPaths = [
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
  ];
  const shouldShowHeader = !hideHeaderPaths.includes(location.pathname);

  if (loading) {
    return <Loader key="loader" />;
  }

  return (
    <>
      {/* {shouldShowHeader && <Header />} */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blockchain" element={<BlockchainDashboard />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/health" element={<HealthDashboard />} />
      </Routes>
    </>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <Layout />
      </Router>
    </Provider>
  );
};

export default App;
