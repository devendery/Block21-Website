import axios from 'axios';
import { B21_CONTRACT_ADDRESS } from './utils';

export interface MarketData {
  btc: number;
  eth: number;
  b21: number;
}

export const getMarketData = async (): Promise<MarketData> => {
  try {
    // Fetch BTC and ETH from CoinGecko
    const coingeckoResponse = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd'
    );
    
    // Fetch B21 from DexScreener
    // Note: DexScreener might not have data for a new token immediately, handle gracefully
    let b21Price = 0;
    try {
        const dexScreenerResponse = await axios.get(
        `https://api.dexscreener.com/latest/dex/tokens/${B21_CONTRACT_ADDRESS}`
        );
        if (dexScreenerResponse.data.pairs && dexScreenerResponse.data.pairs.length > 0) {
            b21Price = parseFloat(dexScreenerResponse.data.pairs[0].priceUsd);
        }
    } catch (e) {
        console.warn("DexScreener fetch failed", e);
    }

    return {
      btc: coingeckoResponse.data.bitcoin.usd,
      eth: coingeckoResponse.data.ethereum.usd,
      b21: b21Price,
    };
  } catch (error) {
    console.error('Error fetching market data:', error);
    return { btc: 0, eth: 0, b21: 0 };
  }
};

export const getICOStatus = async () => {
  try {
    const response = await fetch('/ico-status.json');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching ICO status:', error);
    return { round: 1, total: 210000, remaining: 210000 };
  }
};
