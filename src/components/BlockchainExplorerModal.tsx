import React, { useState } from 'react';
import Modal from './Modal';
import { blockchainApi } from '../api/blockchainApi';

interface BlockchainExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface WalletData {
  ethBalance: string;
  totalValueUSD?: number;
  tokenBalances?: Array<{
    balance: string;
    metadata: {
      name: string;
      symbol: string;
      decimals: number;
    };
  }>;
}

const BlockchainExplorerModal: React.FC<BlockchainExplorerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [walletAddress, setWalletAddress] = useState('');
  const [ethBalance, setEthBalance] = useState('');
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetEthBalance = async () => {
    if (!walletAddress.trim()) {
      setError('Please enter a wallet address');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await blockchainApi.getEthBalance(walletAddress);
      setEthBalance(response.balance);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch ETH balance');
    }
    setLoading(false);
  };

  const handleGetWalletData = async () => {
    if (!walletAddress.trim()) {
      setError('Please enter a wallet address');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await blockchainApi.getWalletData(walletAddress);
      setWalletData(response.data);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch wallet data');
    }
    setLoading(false);
  };

  const resetModal = () => {
    setWalletAddress('');
    setEthBalance('');
    setWalletData(null);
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
      title="Blockchain Explorer"
      icon="🔗"
      color="#1519f7ff"
    >
      <div className="section">
        <h3>Wallet Information</h3>
        <p className="section-description">
          Enter an Ethereum address to explore wallet balances and token holdings.
        </p>
        
        <div className="input-group">
          <label htmlFor="wallet-address">Ethereum Address</label>
          <input
            id="wallet-address"
            type="text"
            placeholder="0x742d35Cc6634C0532925a3b8D4C2F0E4C0C0C0C0"
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button 
            onClick={handleGetEthBalance}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Loading...' : 'Get ETH Balance'}
          </button>
          <button 
            onClick={handleGetWalletData}
            disabled={loading}
            className="btn-secondary"
          >
            {loading ? 'Loading...' : 'Get Full Wallet Data'}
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

        {ethBalance && (
          <div className="result-card">
            <h4>ETH Balance</h4>
            <div className="balance">{ethBalance} ETH</div>
            <p>Current Ethereum balance for this address</p>
          </div>
        )}

        {walletData && (
          <div className="result-card">
            <h4>Complete Wallet Analysis</h4>
            <div className="wallet-stats">
              <div className="stat-item">
                <span className="stat-label">ETH Balance</span>
                <span className="stat-value">{walletData.ethBalance} ETH</span>
              </div>
              {walletData.totalValueUSD && (
                <div className="stat-item">
                  <span className="stat-label">Total Value</span>
                  <span className="stat-value">${walletData.totalValueUSD.toFixed(2)} USD</span>
                </div>
              )}
            </div>
            
            {walletData.tokenBalances && walletData.tokenBalances.length > 0 && (
              <div className="token-section">
                <h5>Token Holdings ({walletData.tokenBalances.length})</h5>
                <div className="token-list">
                  {walletData.tokenBalances.map((token, index) => (
                    <div key={index} className="token-item">
                      <div className="token-info">
                        <span className="token-name">{token.metadata.name}</span>
                        <span className="token-symbol">({token.metadata.symbol})</span>
                      </div>
                      <span className="token-balance">{token.balance}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default BlockchainExplorerModal;
