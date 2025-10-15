import React from "react";
import "./Loader.css";
import { SiBitcoin } from "react-icons/si"; // Bitcoin icon from react-icons/si

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <div className="coin-spinner">
        <SiBitcoin className="crypto-icon" />
      </div>
      <p className="loading-text">Loading your dashboard...</p>
    </div>
  );
};

export default Loader;
