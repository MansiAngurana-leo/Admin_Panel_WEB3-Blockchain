import api from '../utils/axiosConfig';

export interface TokenBalance {
  balance: string;
  metadata: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

export interface WalletData {
  ethBalance: string;
  tokenBalances: TokenBalance[];
  totalValueUSD?: number;
}

export interface BlockInfo {
  number: number;
  hash: string;
  timestamp: number;
  transactions: string[];
  gasUsed: string;
  gasLimit: string;
}

export interface NetworkInfo {
  name: string;
  chainId: number;
  blockNumber: number;
}

export interface TransactionInfo {
  hash: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gasUsed?: string;
  blockNumber?: number;
  status?: number;
}

export const blockchainApi = {
  // Get ETH balance
  getEthBalance: async (address: string) => {
    const response = await api.get(`/api/blockchain/balance/eth/${address}`);
    return response.data;
  },

  // Get token balance
  getTokenBalance: async (tokenAddress: string, walletAddress: string) => {
    const response = await api.get(`/api/blockchain/balance/token/${tokenAddress}/${walletAddress}`);
    return response.data;
  },

  // Get comprehensive wallet data
  getWalletData: async (address: string): Promise<{ data: WalletData }> => {
    const response = await api.get(`/api/blockchain/wallet/${address}`);
    return response.data;
  },

  // Get multiple token balances
  getMultipleTokenBalances: async (walletAddress: string, tokenAddresses: string[]) => {
    const response = await api.post(`/api/blockchain/balances/${walletAddress}`, {
      tokenAddresses
    });
    return response.data;
  },

  // Get token metadata
  getTokenMetadata: async (tokenAddress: string) => {
    const response = await api.get(`/api/blockchain/token/${tokenAddress}`);
    return response.data;
  },

  // Get transaction details
  getTransaction: async (txHash: string): Promise<{ transaction: TransactionInfo }> => {
    const response = await api.get(`/api/blockchain/transaction/${txHash}`);
    return response.data;
  },

  // Get current gas price
  getGasPrice: async () => {
    const response = await api.get('/api/blockchain/gas-price');
    return response.data;
  },

  // Get block information
  getBlockInfo: async (blockNumber?: number): Promise<{ block: BlockInfo }> => {
    const endpoint = blockNumber 
      ? `/api/blockchain/block/${blockNumber}` 
      : '/api/blockchain/block';
    const response = await api.get(endpoint);
    return response.data;
  },

  // Get network information
  getNetworkInfo: async (): Promise<{ network: NetworkInfo }> => {
    const response = await api.get('/api/blockchain/network');
    return response.data;
  },

  // Validate Ethereum address
  validateAddress: async (address: string) => {
    const response = await api.get(`/api/blockchain/validate/${address}`);
    return response.data;
  }
};
