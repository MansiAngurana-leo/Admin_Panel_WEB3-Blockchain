import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";

// Pages
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ForgetPassword from "./pages/ForgetPassword/ForgetPassword";
import ResetPassword from "./pages/ForgetPassword/RessetPassword";
import BlockchainDashboard from "./pages/BlockchainDashboard/BlockchainDashboard";
import Dashboard from "./pages/Dashboard/Dashboard";
// import GameFun from "./pages/GameFun/GameFun";
import LandingPage from "./pages/LandingPage";
import MarketPage from "./pages/MarketPage/MarketPage";
import CoinHealth from "./pages/Health/CoinHealth";

const Layout: React.FC = () => {
  const location = useLocation();
                     
  // Hide header on auth pages
  const hideHeaderPaths = ['/login', '/signup', '/forgot-password', '/reset-password'];
  const shouldShowHeader = !hideHeaderPaths.includes(location.pathname);

  return (
    <>
      {/* {shouldShowHeader && <Header />} */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blockchain" element={<BlockchainDashboard />} />
        {/* <Route path="/gamefun" element={<GameFun />} /> */}
        <Route path="market" element={<MarketPage />} />
        <Route path='health' element={<CoinHealth />} />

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
