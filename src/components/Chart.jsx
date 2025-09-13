import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Chart = ({ data, timeframe }) => {
  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    
    if (timeframe === '1') {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else if (timeframe === '7') {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const formatTooltipLabel = (label) => {
    const date = new Date(label);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface p-3 rounded-md shadow-card border border-gray-200">
          <p className="text-sm text-gray-600">{formatTooltipLabel(label)}</p>
          <p className="text-lg font-semibold text-text">
            ${payload[0].value.toFixed(8)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <p className="text-gray-500">No chart data available</p>
      </div>
    );
  }

  const minPrice = Math.min(...data.map(d => d.price));
  const maxPrice = Math.max(...data.map(d => d.price));
  const range = maxPrice - minPrice;
  const yAxisMin = Math.max(0, minPrice - range * 0.1);
  const yAxisMax = maxPrice + range * 0.1;

  return (
    <div className="h-64 sm:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="timestamp"
            tickFormatter={formatXAxisLabel}
            stroke="#6b7280"
            fontSize={12}
            tickCount={6}
          />
          <YAxis 
            domain={[yAxisMin, yAxisMax]}
            tickFormatter={(value) => `$${value.toFixed(8)}`}
            stroke="#6b7280"
            fontSize={12}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="hsl(200, 90%, 50%)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "hsl(200, 90%, 50%)" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;