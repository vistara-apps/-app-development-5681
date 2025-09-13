import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const PriceDisplay = ({ currentPrice, priceChange24h, lastUpdated }) => {
  const isPositive = priceChange24h >= 0;
  
  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="text-center">
        <h2 className="text-sm font-medium text-gray-600 mb-2">BONK/USD</h2>
        
        {/* Current Price */}
        <div className="mb-4">
          <p className="text-3xl sm:text-4xl font-bold text-text">
            ${currentPrice ? currentPrice.toFixed(8) : '0.00000000'}
          </p>
        </div>

        {/* 24h Change */}
        <div className={`flex items-center justify-center space-x-1 ${
          isPositive ? 'text-price-up' : 'text-price-down'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span className="text-sm font-medium">
            {priceChange24h ? `${priceChange24h.toFixed(2)}%` : '0.00%'}
          </span>
          <span className="text-xs text-gray-500">24h</span>
        </div>

        {/* Last Updated */}
        {lastUpdated && (
          <p className="text-xs text-gray-500 mt-4">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        )}
      </div>

      {/* Price Action Indicators */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-600">Today's Range</p>
            <p className="text-sm font-medium text-text">
              {currentPrice ? (
                <>
                  ${(currentPrice * 0.95).toFixed(8)} - ${(currentPrice * 1.05).toFixed(8)}
                </>
              ) : (
                '--'
              )}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Volume</p>
            <p className="text-sm font-medium text-text">$45.2M</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceDisplay;