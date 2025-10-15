import React, { useState } from 'react';
import Modal from './Modal';
import { blockchainApi } from '../api/blockchainApi';

interface TokenExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TokenMetadata {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply?: string;
}

const TokenExplorerModal: React.FC<TokenExplorerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [tokenAddress, setTokenAddress] = useState('');
  const [tokenMetadata, setTokenMetadata] = useState<TokenMetadata | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetTokenMetadata = async () => {
    if (!tokenAddress.trim()) {
      setError('Please enter a token contract address');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await blockchainApi.getTokenMetadata(tokenAddress);
      setTokenMetadata(response.metadata);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch token metadata');
    }
    setLoading(false);
  };

  const resetModal = () => {
    setTokenAddress('');
    setTokenMetadata(null);
    setError('');
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const popularTokens = [
    { name: 'USDC', address: '0xA0b86a33E6441C8C7D3f5C3C4e6b3c4e6b3c4e6b' },
    { name: 'USDT', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7' },
    { name: 'WETH', address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2' },
    { name: 'UNI', address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984' }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Token Explorer"
      icon="🪙"
      color="#f59e0b"
    >
      <div className="section">
        <h3>ERC-20 Token Analysis</h3>
        <p className="section-description">
          Discover detailed information about ERC-20 tokens including metadata, supply, and more.
        </p>
        
        <div className="input-group">
          <label htmlFor="token-address">Token Contract Address</label>
          <input
            id="token-address"
            type="text"
            placeholder="0xA0b86a33E6441C8C7D3f5C3C4e6b3c4e6b3c4e6b"
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
          />
        </div>

        <div className="popular-tokens">
          <h4>Popular Tokens</h4>
          <div className="token-chips">
            {popularTokens.map((token) => (
              <button
                key={token.name}
                className="token-chip"
                onClick={() => setTokenAddress(token.address)}
              >
                {token.name}
              </button>
            ))}
          </div>
        </div>

        <div className="button-group">
          <button 
            onClick={handleGetTokenMetadata}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Analyzing...' : 'Analyze Token'}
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

        {tokenMetadata && (
          <div className="result-card">
            <h4>Token Information</h4>
            <div className="token-header">
              <div className="token-identity">
                <div className="token-name-large">{tokenMetadata.name}</div>
                <div className="token-symbol-large">{tokenMetadata.symbol}</div>
              </div>
            </div>
            
            <div className="token-stats">
              <div className="stat-item">
                <span className="stat-label">Decimals</span>
                <span className="stat-value">{tokenMetadata.decimals}</span>
              </div>
              {tokenMetadata.totalSupply && (
                <div className="stat-item">
                  <span className="stat-label">Total Supply</span>
                  <span className="stat-value">{tokenMetadata.totalSupply}</span>
                </div>
              )}
              <div className="stat-item">
                <span className="stat-label">Contract Address</span>
                <code className="stat-value contract-address">{tokenAddress}</code>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TokenExplorerModal;
