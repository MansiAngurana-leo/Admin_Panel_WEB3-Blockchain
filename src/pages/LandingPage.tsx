import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';
import Logo from '../assets/logo.jpg';
import Box from '../assets/Boxes.avif';
import { motion } from "framer-motion";
import SignupModal from '../pages/Signup/SignupModal';
import { Line } from 'react-chartjs-2';
import LoginModal from '../pages/Login/LoginModal';

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement);

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSignupOpen, setIsSignupOpen] = useState(false); 
  const [isLoginOpen, setIsLoginOpen] = useState(false); 
  const [timeRange, setTimeRange] = useState('6M');

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 10,
        borderColor: 'rgba(102, 126, 234, 0.5)',
        borderWidth: 1,
      }
    },
    scales: {
      x: { 
        display: true,
        grid: { display: false },
        ticks: { color: 'rgba(255, 255, 255, 0.6)', font: { size: 10 } }
      },
      y: { 
        display: true,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: 'rgba(255, 255, 255, 0.6)', font: { size: 10 } }
      },
    },
  };

  
  const chartData1 = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Token Price',
      data: [10, 20, 15, 25, 18, 30],
      borderColor: 'rgba(99, 102, 241, 1)',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 0,
    }],
  };

  const chartData2 = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'Transactions',
      data: [50, 75, 60, 90],
      borderColor: 'rgba(34, 197, 94, 1)',
      backgroundColor: 'rgba(34, 197, 94, 0.1)',
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 0,
    }],
  };

  const chartData3 = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: 'Gas Price',
      data: [30, 45, 35, 50, 40, 60],
      borderColor: 'rgba(251, 146, 60, 1)',
      backgroundColor: 'rgba(251, 146, 60, 0.1)',
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 0,
    }],
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" }
    })
  };

  const bookVariants = {
    hidden: { opacity: 0, rotateY: -90, scale: 0.8, transformOrigin: "left center" },
    visible: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: { duration: 1, ease: "easeOut" }
    }
  };

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="logo logo-text">
          <img className='logo-img' src={Logo} alt="CryptoTrack Logo" height={40} width={40} />
          <span>A</span><span>uth</span>
        </div>
        <nav>
          <LoginModal open={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
          <button onClick={() => setIsLoginOpen(true)} className="btn-nav">Login</button>
          <button onClick={() => setIsSignupOpen(true)} className="btn-nav-primary">Sign Up</button>
        </nav>
      </header>

      <main>
        <SignupModal open={isSignupOpen} onClose={() => setIsSignupOpen(false)} />

        <section className="hero-section">
          <div className="hero-content">
            <h1>The Future of Blockchain Analytics</h1>
            <p>
              Deep dive into the world of crypto with real-time data, powerful analytics, and comprehensive portfolio tracking. All in one place.
            </p>
            <button onClick={() => setIsSignupOpen(true)} className="btn-hero">Get Started for Free</button>
          </div>

          <motion.img
            className="box"
            src={Box}
            alt="floating box"
            animate={{
              x: [0, 20, 0, -20, 0],
              y: [0, -20, -30, -20, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2>Powerful Features, Unmatched Insights</h2>
          <div className="features-grid">
            
            {/* Live Token Charts Card */}
            <motion.div
              className="feature-card"
              custom={0}
              variants={{cardVariants}}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card-header">
                <div className="card-title">
                  <span className="feature-icon">📈</span>
                  <h3>Live Token Charts</h3>
                </div>
                <div className="time-selector">
                  {['1D', '1W', '1M', '6M', '1Y', 'All'].map((range) => (
                    <button
                      key={range}
                      className={`time-btn ${timeRange === range ? 'active' : ''}`}
                      onClick={() => setTimeRange(range)}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-container">
                <Line options={chartOptions} data={chartData1} />
              </div>
              <div className="card-footer">
                <div className="stat">
                  <span className="stat-label">Current Value</span>
                  <span className="stat-value positive">$203.65</span>
                </div>
                <div className="stat">
                  <span className="stat-label">24h Change</span>
                  <span className="stat-value positive">+5.63%</span>
                </div>
              </div>
            </motion.div>

            {/* Blockchain Explorer Card */}
            <motion.div
              className="feature-card"
              custom={1}
              variants={{cardVariants}}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card-header">
                <div className="card-title">
                  <span className="feature-icon">🔗</span>
                  <h3>Blockchain Explorer</h3>
                </div>
              </div>
              <div className="chart-container">
                <Line options={chartOptions} data={chartData2} />
              </div>
              <div className="card-footer">
                <div className="stat">
                  <span className="stat-label">Total Transactions</span>
                  <span className="stat-value">1,245,892</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Active Wallets</span>
                  <span className="stat-value">89,234</span>
                </div>
              </div>
              <p className="card-description">
                Analyze wallets, explore tokens, and track transactions with our integrated blockchain exploration tools.
              </p>
            </motion.div>

            {/* Network Analytics Card */}
            <motion.div
              className="feature-card"
              custom={2}
              variants={{cardVariants}}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="card-header">
                <div className="card-title">
                  <span className="feature-icon">📊</span>
                  <h3>Network Analytics</h3>
                </div>
              </div>
              <div className="chart-container">
                <Line options={chartOptions} data={chartData3} />
              </div>
              <div className="card-footer">
                <div className="stat">
                  <span className="stat-label">Avg Gas Price</span>
                  <span className="stat-value">45 Gwei</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Network Health</span>
                  <span className="stat-value positive">98.5%</span>
                </div>
              </div>
              <p className="card-description">
                Get a bird's-eye view of network health, gas prices, and block information to stay ahead of the curve.
              </p>
            </motion.div>
          </div>
        </section>
        <motion.section
          className="cta-section"
          variants={{bookVariants}}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2>Ready To Take Control?</h2>
          <p>logIn nowand unlock the full potential of your crypto journey.</p>
          {/* <button onClick={() => setIsSignupOpen(true)} className="btn-cta">LogIn</button> */}
                    <button onClick={() => setIsLoginOpen(true)} className="btn-cta">Login</button>

        </motion.section>
      </main>

      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} CryptoTrack. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;