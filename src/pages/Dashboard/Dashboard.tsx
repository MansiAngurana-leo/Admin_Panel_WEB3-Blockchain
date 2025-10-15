// src/pages/Dashboard/Dashboard.tsx
import { useState, useEffect } from 'react';
import {
  TrendingUp, Search, Settings, Bell, ArrowUpRight, ArrowDownRight, Star, MessageSquare, HousePlus, User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/logo.jpg';
import MarketPage from '../MarketPage/MarketPage';
import CoinHealth from "../Health/CoinHealth";
import './Dashboard.css';
import { fetchDashboardData } from '../../api/dasboardApi';

const Dashboard: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24H');
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [activePage, setActivePage] = useState<'home' | 'market' | 'coin'>('home');
  const [topAssets, setTopAssets] = useState<any[]>([]);
  const [portfolioAssets, setPortfolioAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const { data } = await fetchDashboardData();
        if (data.success) {
          setTopAssets(data.topAssets);
          setPortfolioAssets(data.portfolioAssets);
        }
      } catch (err) {
        console.error("Error loading dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  const handleTimeframeChange = async (option: string) => {
    setSelectedTimeframe(option);
    setLoading(true);
    try {
      const { data } = await fetchDashboardData(option);
      if (data.success) {
        setTopAssets(data.topAssets);
        setPortfolioAssets(data.portfolioAssets);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const MiniChart = ({ trend = 'up' }: { trend?: 'up' | 'down' }) => (
    <svg width="60" height="30" className="mini-chart">
      <path
        d={trend === 'up'
          ? "M5,25 Q15,20 25,15 Q35,10 45,5 Q55,8 60,12"
          : "M5,5 Q15,10 25,15 Q35,20 45,25 Q55,22 60,18"}
        stroke={trend === 'up' ? '#10b981' : '#ef4444'}
        strokeWidth="2"
        fill="none"
      />
      <circle cx="60" cy={trend === 'up' ? 12 : 18} r="2" fill={trend === 'up' ? '#10b981' : '#ef4444'} />
    </svg>
  );

  const NavItem = ({ icon: Icon, label, active = false }: { icon: any; label: string; active?: boolean }) => (
    <div className={`nav-item ${active ? 'active' : ''}`}>
      <Icon size={18} />
      <span>{label}</span>
    </div>
  );

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="logo-section">
          <div className="logo">
            <img className='logo-img' src={Logo} alt="CryptoTrack Logo" height={40} width={40} />
            <span>A</span><span>uth</span>
          </div>
        </div>

        <div className="nav-menu">
          <div className={`nav-item ${activePage === 'home' ? 'active' : ''}`} onClick={() => setActivePage('home')}>
            <HousePlus size={18} />
            <span>Home</span>
          </div>
          <div className={`nav-item ${activePage === 'market' ? 'active' : ''}`} onClick={() => setActivePage('market')}>
            <TrendingUp size={18} />
            <span>Market</span>
          </div>
          <div className={`nav-item ${activePage === 'coin' ? 'active' : ''}`} onClick={() => setActivePage('coin')}>
            <User size={18} />
            <span>Health Check</span>
          </div>

          <NavItem icon={Search} label="Insights" />
          <NavItem icon={User} label="Users" />
          <NavItem icon={Star} label="Watchlist" />
          <NavItem icon={Settings} label="Tools" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        {/* Header shows only on Home and Market */}
        {(activePage === 'home' || activePage === 'market') && (
          <header className="dashboard-header">
            <div className="header-left">
              <h1>{activePage === 'home' ? 'Dashboard' : 'Market'}</h1>
              <p>{activePage === 'home'
                  ? 'Track, manage and forecast your assets • Live Data'
                  : 'CoinMarketCap 100 Index • Live market data'}
              </p>
            </div>
            <div className="header-right">
              <div className="user-section">
                <div className="user-avatar">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="User" />
                </div>
                <div className="user-info">
                  <span className="user-name">Rene Wells</span>
                  <span className="user-handle">@chef_crypto_ow</span>
                  <span className="pro-badge">PRO</span>
                </div>
              </div>
              <button className="deposit-btn" onClick={() => alert("Deposit modal coming soon!")}>Deposit</button>
              <Bell size={20} className="notification-icon" />
              <Search size={20} className="search-icon" />
              <div className="settings-container">
                <Settings size={20} className="settings-icon" onClick={() => setShowSettingsMenu(!showSettingsMenu)} />
                {showSettingsMenu && (
                  <div className="settings-dropdown">
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                  </div>
                )}
              </div>
            </div>
          </header>
        )}

        {/* Home Page */}
        {activePage === 'home' && (
          <div className="dashboard-content" style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 80px)', padding: 24, background: "black" }}>
            {/* Top Gainers Cards */}
            <section className="top-gainers">
              <div className="section-controls">
                <div className="timeframe-selector">
                  {['24H', 'Gainers', 'Asc'].map(option => (
                    <button
                      key={option}
                      className={`timeframe-btn ${selectedTimeframe === option ? 'active' : ''}`}
                      onClick={() => handleTimeframeChange(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gainers-grid">
                {loading ? (
                  <p className="loading-placeholder">Fetching live data...</p>
                ) : (
                  topAssets.map((asset, index) => (
                    <div key={index} className="gainer-card">
                      <div className="card-header">
                        <div className="asset-info">
                          <div className="asset-icon">{asset.icon}</div>
                          <div>
                            <div className="asset-symbol">{asset.symbol}</div>
                            <div className="asset-name">{asset.name}</div>
                          </div>
                        </div>
                      </div>
                      <div className="reward-section">
                        <span className="reward-label">Reward Rate</span>
                        <div className="reward-rate">{asset.change}</div>
                        <div className={`change-indicator ${asset.color}`}>
                          {asset.color === 'green' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {asset.change}
                        </div>
                      </div>
                      <div className="chart-container">
                        <MiniChart trend={asset.color === 'green' ? 'up' : 'down'} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Portfolio Table */}
            <section className="your-assets">
              <div className="section-header">
                <div className="section-title">
                  <h2>Your Assets</h2>
                  <span className="asset-count">{portfolioAssets.length} Assets</span>
                </div>
              </div>

              <div className="assets-table">
                <div className="table-header">
                  <div className="col-coin">Coin</div>
                  <div className="col-price">Last price</div>
                  <div className="col-trend">Trend</div>
                  <div className="col-volume">Volume</div>
                  <div className="col-chart">Chart</div>
                </div>

                {loading ? (
                  <p className="loading-placeholder">Loading portfolio...</p>
                ) : (
                  portfolioAssets.map((asset, index) => (
                    <div key={index} className="table-row">
                      <div className="col-coin">
                        <div className="coin-info">
                          <div className="coin-icon">{asset.symbol}</div>
                          <div>
                            <div className="coin-symbol">{asset.name} {asset.symbol}</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-price">{asset.price}</div>
                      <div className="col-trend">
                        <span className={`trend-indicator ${asset.change.startsWith('+') ? 'positive' : 'negative'}`}>
                          {asset.change.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {asset.change}
                        </span>
                      </div>
                      <div className="col-volume">{asset.volume}</div>
                      <div className="col-chart">
                        <MiniChart trend={asset.chart} />
                        <button className="trade-btn">TRADE</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}

        {/* Market Page */}
        {activePage === 'market' && <MarketPage />}

        {/* Health Check Page */}
        {activePage === 'coin' && (
          <div className="dashboard-content" style={{ padding: 24, overflowY: 'auto', maxHeight: '100vh', background: "black" }}>
            <CoinHealth />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
