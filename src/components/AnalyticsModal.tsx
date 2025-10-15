import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { blockchainApi } from '../api/blockchainApi';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NetworkInfo {
  name: string;
  chainId: number;
}

interface BlockInfo {
  number: number;
  hash: string;
  timestamp: number;
  transactions: string[];
  gasUsed: string;
  gasLimit: string;
}

const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose
}) => {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [gasPrice, setGasPrice] = useState('');
  const [blockNumber, setBlockNumber] = useState('');
  const [blockInfo, setBlockInfo] = useState<BlockInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadNetworkInfo();
      loadGasPrice();
    }
  }, [isOpen]);

  const loadNetworkInfo = async () => {
    try {
      const response = await blockchainApi.getNetworkInfo();
      setNetworkInfo(response.network);
    } catch (error) {
      console.error('Failed to load network info:', error);
    }
  };

  const loadGasPrice = async () => {
    try {
      const response = await blockchainApi.getGasPrice();
      setGasPrice(response.gasPrice);
    } catch (error) {
      console.error('Failed to load gas price:', error);
    }
  };

  const handleGetBlockInfo = async () => {
    setLoading(true);
    setError('');
    try {
      const blockNum = blockNumber ? parseInt(blockNumber) : undefined;
      const response = await blockchainApi.getBlockInfo(blockNum);
      setBlockInfo(response.block);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch block info');
    }
    setLoading(false);
  };

  const resetModal = () => {
    setBlockNumber('');
    setBlockInfo(null);
    setError('');
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Network Analytics"
      icon="📊"
      color="#10b981"
    >
      <div className="analytics-grid">
        {/* Network Overview */}
        <div className="analytics-section">
          <h3>Network Overview</h3>
          <div className="stats-grid">
            {networkInfo && (
              <div className="stat-card">
                <div className="stat-icon">🌐</div>
                <div className="stat-content">
                  <div className="stat-label">Network</div>
                  <div className="stat-value">{networkInfo.name}</div>
                  <div className="stat-meta">Chain ID: {networkInfo.chainId}</div>
                </div>
              </div>
            )}
            
            {gasPrice && (
              <div className="stat-card">
                <div className="stat-icon">⛽</div>
                <div className="stat-content">
                  <div className="stat-label">Gas Price</div>
                  <div className="stat-value">{gasPrice}</div>
                  <div className="stat-meta">gwei</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Block Explorer */}
        <div className="analytics-section">
          <h3>Block Information</h3>
          <p className="section-description">
            Explore specific blocks or get the latest block information.
          </p>
          
          <div className="input-group">
            <label htmlFor="block-number">Block Number (optional)</label>
            <input
              id="block-number"
              type="number"
              placeholder="Leave empty for latest block"
              value={blockNumber}
              onChange={(e) => setBlockNumber(e.target.value)}
            />
          </div>

          <div className="button-group">
            <button 
              onClick={handleGetBlockInfo}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Loading...' : 'Get Block Info'}
            </button>
          </div>

          {error && (
            <div className="error-message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#ef4444" strokeWidth="2"/>
                <line x1="15" y1="9" x2="9" y2="15" stroke="#ef4444" strokeWidth="2"/>
                <line x1="9" y1="9" x2="15" y2="15" stroke="#ef4444" strokeWidth="2"/>
              </svg>
              {error}
            </div>
          )}

          {blockInfo && (
            <div className="result-card">
              <h4>Block #{blockInfo.number}</h4>
              <div className="block-details">
                <div className="detail-row">
                  <span className="detail-label">Hash:</span>
                  <code className="detail-value">{blockInfo.hash}</code>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Timestamp:</span>
                  <span className="detail-value">
                    {new Date(blockInfo.timestamp * 1000).toLocaleString()}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Transactions:</span>
                  <span className="detail-value highlight">{blockInfo.transactions.length}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Gas Used:</span>
                  <span className="detail-value">{blockInfo.gasUsed}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Gas Limit:</span>
                  <span className="detail-value">{blockInfo.gasLimit}</span>
                </div>
              </div>
              
              {blockInfo.transactions.length > 0 && (
                <div className="transactions-preview">
                  <h5>Recent Transactions</h5>
                  <div className="tx-list">
                    {blockInfo.transactions.slice(0, 3).map((tx, index) => (
                      <div key={index} className="tx-item">
                        <code>{tx}</code>
                      </div>
                    ))}
                    {blockInfo.transactions.length > 3 && (
                      <div className="tx-more">
                        +{blockInfo.transactions.length - 3} more transactions
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default AnalyticsModal;
