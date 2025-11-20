import React, { useState } from 'react';
import { Table, Button, Badge, Avatar, Tabs, Card, Statistic, Progress } from 'antd';
import { BellOutlined, SettingOutlined, ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './MarketPage.css';

const MarketPage = () => {
  const [activeTab, setActiveTab] = useState('1');


  const chartData = Array.from({ length: 40 }, (_, i) => ({
    value: 2250 + Math.sin(i / 5) * 100 + Math.random() * 50,
  }));


  const pieData = [
    { name: 'Red', value: 25, color: '#ff7a7aff' },
    { name: 'Green', value: 30, color: '#94b367ff' },
    { name: 'Black', value: 20, color: '#1F2937' },
    { name: 'Purple', value: 15, color: '#7e6aacff' },
    { name: 'White', value: 10, color: '#F3F4F6' },
  ];

  const constituents = [
    { rank: 1, name: 'Bitcoin', symbol: 'BTC', price: 394559.21, trend: -0.96, marketCap: 781812.05, weight: 26.01, color: '#F7931A' },
    { rank: 2, name: 'Auto Token', symbol: 'AUTO', price: 43981.19, trend: -1.47, marketCap: 125543.9, weight: 30.36, color: '#F59E0B' },
    { rank: 3, name: 'Infracoin', symbol: 'INB', price: 71812.05, trend: -0.95, marketCap: 60193.14, weight: 9.64, color: '#6B7280' },
    { rank: 4, name: 'Blockport', symbol: 'BPT', price: 301229.07, trend: -1.18, marketCap: 3364.83, weight: 7.27, color: '#3B82F6' },
    { rank: 5, name: 'Anchored', symbol: 'AUR', price: 101059.86, trend: -0.72, marketCap: 4761.19, weight: 36.15, color: '#8B5CF6' },
    { rank: 6, name: 'Cobinhood', symbol: 'COB', price: 125543.91, trend: -0.42, marketCap: 1896.19, weight: 43.51, color: '#10B981' },
    { rank: 7, name: 'Auto Token', symbol: 'AUTO', price: 60193.14, trend: -0.75, marketCap: 1665.94, weight: 43.14, color: '#F59E0B' },
    { rank: 8, name: 'Infracoin', symbol: 'INB', price: 336784.83, trend: -1.27, marketCap: 932.25, weight: 3.39, color: '#6B7280' },
  ];

  const columns = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 60,
    },
    {
      title: 'Coin',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="coin-cell">
          <Avatar style={{ backgroundColor: record.color }} size="small" />
          <div className="coin-info">
            <div className="coin-name">{text}</div>
            <div className="coin-symbol">{record.symbol}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      align: 'right',
      render: (price) => `$${price.toLocaleString()}`,
    },
    {
      title: 'Trend',
      dataIndex: 'trend',
      key: 'trend',
      align: 'right',
      render: (trend) => (
        <span className="trend-negative">
          <ArrowDownOutlined /> {trend}%
        </span>
      ),
    },
    {
      title: 'Market Cap',
      dataIndex: 'marketCap',
      key: 'marketCap',
      align: 'right',
      render: (cap) => `$${cap.toLocaleString()}`,
    },
    {
      title: 'Coin Weight',
      dataIndex: 'weight',
      key: 'weight',
      align: 'right',
      render: (weight) => (
        <div className="weight-cell">
          <Progress percent={weight} strokeColor="#10B981" showInfo={false} style={{ width: 60 }} />
          <span>{weight}%</span>
        </div>
      ),
    },
  ];

  const tabItems = [
    {
      key: '1',
      label: 'CMC 100',
    },
    {
      key: '2',
      label: 'Constituent weights',
    },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <div className="header-content">
          <div className="user-section">
            <Avatar size={40} className="user-avatar" />
            <div>
              <div className="user-name">
               Mansi Angurana <Badge count="PRO" style={{ backgroundColor: '#374151', marginLeft: 8 }} />
              </div>
              <div className="user-handle">@leftist_crypto_gw</div>
            </div>
          </div>
          <div className="header-actions">
            {/* <Button type="default" className="deposit-btn">Deposit</Button> */}
            {/* <Badge count={6} style={{ backgroundColor: '#10B981' }}>
              <BellOutlined style={{ fontSize: 20, color: '#9CA3AF' }} />
            </Badge> */}
            <Button type="text" icon={<SettingOutlined />} className="settings-btn">  
              Settings
            </Button>
          </div>
        </div>
      </div>

     
      <div className="main-content">
        <div className="title-section">
          <div className="title-row">
            <h1 className="main-title">CoinMarketCap 100 Index</h1>
            <Button size="small" className="action-btn">Factsheet</Button>
            <Button size="small" className="action-btn">Methodology</Button>
            <Button size="small" className="action-btn">API details</Button>
            <Button size="small" className="action-btn">More details</Button>
          </div>
          <div className="last-update">Last update: Dec 21 2024 - 07:05 PM</div>
        </div>

        <div className="grid-3">
          <Card className="price-card">
            <div className="card-label">CMC 100</div>
            <Statistic
              value={262.84}
              precision={2}
              prefix="$"
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}
            />
            <div className="profit-snapshot">
              <ArrowUpOutlined style={{ color: '#10B981' }} />
              <span style={{ color: '#10B981', marginLeft: 8 }}>40%</span>
              <span className="label-text">24-Hour Profit Snapshot</span>
            </div>
            <div className="yearly-performance">
              <div className="section-title">Yearly Performance</div>
              <div className="performance-cards">
                <Card className="performance-card high">
                  <div className="performance-label">High - 5 Dec 2024</div>
                  <div className="performance-value">$229.68</div>
                </Card>
                <Card className="performance-card low">
                  <div className="performance-label">Low - 23 Jan 2024</div>
                  <div className="performance-value">$103.41</div>
                </Card>
              </div>
            </div>
          </Card>

          {/* Chart */}
          <Card className="chart-card">
            <div className="chart-header">
              <h2 className="chart-title">CoinMarketCap 100 Index Chart</h2>
              <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                items={tabItems}
                size="small"
                className="chart-tabs"
              />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis hide />
                <YAxis domain={[2200, 2450]} stroke="#6B7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Line type="monotone" dataKey="value" stroke="#10B981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Historical Values */}
        <Card className="historical-card">
          <h3 className="section-title">Historical Values</h3>
          <div className="historical-grid">
            <div className="historical-item">
              <div className="historical-label">Yesterday</div>
              <Statistic
                value={225.02}
                precision={2}
                prefix="$"
                valueStyle={{ color: '#fff', fontSize: 20 }}
              />
              <div className="trend-positive">
                <ArrowUpOutlined /> 40.03%
              </div>
            </div>
            <div className="historical-item">
              <div className="historical-label">Last week</div>
              <Statistic
                value={187.96}
                precision={2}
                prefix="$"
                valueStyle={{ color: '#fff', fontSize: 20 }}
              />
              <div className="trend-negative">
                <ArrowDownOutlined /> 10.78%
              </div>
            </div>
            <div className="historical-item">
              <div className="historical-label">Last month</div>
              <Statistic
                value={202.87}
                precision={2}
                prefix="$"
                valueStyle={{ color: '#fff', fontSize: 20 }}
              />
              <div className="trend-positive">
                <ArrowUpOutlined /> 13.87%
              </div>
            </div>
          </div>
        </Card>

        <div className="grid-constituents">
          {/* Constituents Table */}
          <Card className="constituents-card">
            <h3 className="section-title">CoinMarketCap 100 Index Constituents</h3>
            <Table
              columns={columns}
              dataSource={constituents}
              pagination={false}
              rowKey="rank"
              className="constituents-table"
            />
          </Card>

          {/* Exchange Pie Chart */}
          <Card className="exchange-card">
            <h3 className="section-title">Exchange</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>

              </PieChart>
            </ResponsiveContainer>
            <div className="exchange-value">3,450</div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MarketPage;