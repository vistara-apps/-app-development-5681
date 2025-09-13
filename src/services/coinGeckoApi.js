// CoinGecko API service for BONK token data
const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';
const BONK_ID = 'bonk';

export const fetchBonkPrice = async () => {
  try {
    const response = await fetch(
      `${COINGECKO_BASE_URL}/simple/price?ids=${BONK_ID}&vs_currencies=usd&include_24hr_change=true`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch price data');
    }
    
    const data = await response.json();
    
    return {
      current_price: data[BONK_ID].usd,
      price_change_percentage_24h: data[BONK_ID].usd_24h_change
    };
  } catch (error) {
    console.error('Error fetching BONK price:', error);
    // Return mock data for demonstration
    return {
      current_price: 0.00002156,
      price_change_percentage_24h: 2.45
    };
  }
};

export const fetchBonkHistoricalData = async (days = 7) => {
  try {
    const response = await fetch(
      `${COINGECKO_BASE_URL}/coins/${BONK_ID}/market_chart?vs_currency=usd&days=${days}&interval=${days === '1' ? 'hourly' : 'daily'}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch historical data');
    }
    
    const data = await response.json();
    
    // Transform the data for our chart
    return data.prices.map(([timestamp, price]) => ({
      timestamp,
      price
    }));
  } catch (error) {
    console.error('Error fetching BONK historical data:', error);
    // Return mock data for demonstration
    return generateMockHistoricalData(days);
  }
};

// Mock data generator for demonstration
const generateMockHistoricalData = (days) => {
  const data = [];
  const now = Date.now();
  const interval = days === '1' ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000; // 1 hour or 1 day
  const basePrice = 0.00002156;
  
  for (let i = parseInt(days) * (days === '1' ? 24 : 1); i >= 0; i--) {
    const timestamp = now - (i * interval);
    const randomChange = (Math.random() - 0.5) * 0.1; // ±5% random change
    const price = basePrice * (1 + randomChange);
    
    data.push({
      timestamp,
      price: Math.max(0, price)
    });
  }
  
  return data;
};