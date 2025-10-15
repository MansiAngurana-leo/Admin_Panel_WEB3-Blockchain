import React, { useState } from 'react';
import Modal from './Modal';
import { blockchainApi } from '../api/blockchainApi';

interface TransactionTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TransactionInfo {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasUsed?: string;
  blockNumber?: number;
  status?: number;
}

const TransactionTrackerModal: React.FC<TransactionTrackerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [txHash, setTxHash] = useState('');
  const [transactionData, setTransactionData] = useState<TransactionInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetTransaction = async () => {
    if (!txHash.trim()) {
      setError('Please enter a transaction hash');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await blockchainApi.getTransaction(txHash);
      setTransactionData(response.transaction);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch transaction details');
    }
    setLoading(false);
  };

  const resetModal = () => {
    setTxHash('');
    setTransactionData(null);
    setError('');
    setLoading(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Transaction Tracker"
      icon="📈"
      color="#ef4444"
    >
      <div className="section">
        <h3>Transaction Analysis</h3>
        <p className="section-description">
          Track and analyze Ethereum transactions in real-time. Get detailed information about any transaction.
        </p>
        
        <div className="input-group">
          <label htmlFor="tx-hash">Transaction Hash</label>
          <input
            id="tx-hash"
            type="text"
            placeholder="0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef"
            value={txHash}
            onChange={(e) => setTxHash(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button 
            onClick={handleGetTransaction}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Tracking...' : 'Track Transaction'}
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

        {transactionData && (
          <div className="result-card">
            <div className="transaction-header">
              <h4>Transaction Details</h4>
              {transactionData.status !== undefined && (
                <div className={`status-badge ${transactionData.status === 1 ? 'success' : 'failed'}`}>
                  {transactionData.status === 1 ? '✓ Success' : '✗ Failed'}
                </div>
              )}
            </div>
            
            <div className="transaction-details">
              <div className="detail-section">
                <h5>Basic Information</h5>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Hash</span>
                    <div className="detail-value-container">
                      <code className="detail-value">{transactionData.hash}</code>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(transactionData.hash)}
                        title="Copy to clipboard"
                      >
                        📋
                      </button>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Value</span>
                    <span className="detail-value highlight">{transactionData.value} ETH</span>
                  </div>
                  
                  {transactionData.blockNumber && (
                    <div className="detail-item">
                      <span className="detail-label">Block Number</span>
                      <span className="detail-value">{transactionData.blockNumber}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="detail-section">
                <h5>Addresses</h5>
                <div className="address-flow">
                  <div className="address-item">
                    <span className="address-label">From</span>
                    <div className="address-container">
                      <code className="address-value">{transactionData.from}</code>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(transactionData.from)}
                        title="Copy to clipboard"
                      >
                        📋
                      </button>
                    </div>
                  </div>
                  
                  <div className="flow-arrow">→</div>
                  
                  <div className="address-item">
                    <span className="address-label">To</span>
                    <div className="address-container">
                      <code className="address-value">{transactionData.to}</code>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(transactionData.to)}
                        title="Copy to clipboard"
                      >
                        📋
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h5>Gas Information</h5>
                <div className="gas-stats">
                  <div className="gas-item">
                    <span className="gas-label">Gas Price</span>
                    <span className="gas-value">{transactionData.gasPrice} gwei</span>
                  </div>
                  {transactionData.gasUsed && (
                    <div className="gas-item">
                      <span className="gas-label">Gas Used</span>
                      <span className="gas-value">{transactionData.gasUsed}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TransactionTrackerModal;
