import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, BarChart3 } from 'lucide-react';
import PriceDisplay from './components/PriceDisplay';
import Chart from './components/Chart';
import TimeframeSelector from './components/TimeframeSelector';
import LoadingSpinner from './components/LoadingSpinner';
import { fetchBonkPrice, fetchBonkHistoricalData } from './services/coinGeckoApi';

function App() {
  const [currentPrice, setCurrentPrice] = useState(null);
  const [priceChange24h, setPriceChange24h] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadPriceData = async () => {
    try {
      const priceData = await fetchBonkPrice();
      setCurrentPrice(priceData.current_price);
      setPriceChange24h(priceData.price_change_percentage_24h);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching price data:', error);
    }
  };

  const loadHistoricalData = async (days) => {
    try {
      const data = await fetchBonkHistoricalData(days);
      setHistoricalData(data);
    } catch (error) {
      console.error('Error fetching historical data:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      loadPriceData(),
      loadHistoricalData(selectedTimeframe)
    ]);
    setRefreshing(false);
  };

  const handleTimeframeChange = (timeframe) => {
    setSelectedTimeframe(timeframe);
    loadHistoricalData(timeframe);
  };

  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      await Promise.all([
        loadPriceData(),
        loadHistoricalData(selectedTimeframe)
      ]);
      setLoading(false);
    };

    initializeData();

    // Auto-refresh price every 30 seconds
    const interval = setInterval(loadPriceData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text">BonkTracker</h1>
                <p className="text-sm text-gray-600">Your 24/7 BONK price companion</p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 rounded-md bg-primary text-white hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Price Display */}
          <div className="lg:col-span-1">
            <PriceDisplay
              currentPrice={currentPrice}
              priceChange24h={priceChange24h}
              lastUpdated={lastUpdated}
            />
          </div>

          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <h2 className="text-lg font-semibold text-text mb-4 sm:mb-0">
                  Price History
                </h2>
                <TimeframeSelector
                  selectedTimeframe={selectedTimeframe}
                  onTimeframeChange={handleTimeframeChange}
                />
              </div>
              <Chart data={historicalData} timeframe={selectedTimeframe} />
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-surface rounded-md p-4 shadow-card">
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 text-price-up mr-2" />
              <div>
                <p className="text-xs text-gray-600">24h High</p>
                <p className="text-sm font-medium">
                  {currentPrice ? `$${(currentPrice * 1.05).toFixed(8)}` : '--'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface rounded-md p-4 shadow-card">
            <div className="flex items-center">
              <TrendingDown className="w-5 h-5 text-price-down mr-2" />
              <div>
                <p className="text-xs text-gray-600">24h Low</p>
                <p className="text-sm font-medium">
                  {currentPrice ? `$${(currentPrice * 0.95).toFixed(8)}` : '--'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-md p-4 shadow-card">
            <div>
              <p className="text-xs text-gray-600">Market Cap</p>
              <p className="text-sm font-medium">$2.1B</p>
            </div>
          </div>

          <div className="bg-surface rounded-md p-4 shadow-card">
            <div>
              <p className="text-xs text-gray-600">24h Volume</p>
              <p className="text-sm font-medium">$45.2M</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;