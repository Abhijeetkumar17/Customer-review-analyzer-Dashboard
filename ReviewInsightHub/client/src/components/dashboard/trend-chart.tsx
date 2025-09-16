import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { type TrendData } from "@shared/schema";

export default function TrendChart() {
  const { data: trends, isLoading } = useQuery<TrendData[]>({
    queryKey: ['/api/reviews/trends'],
  });

  if (isLoading || !trends) {
    return (
      <div className="bg-card rounded-lg border border-border p-6" data-testid="trend-chart-loading">
        <div className="flex items-center justify-between mb-6">
          <div className="h-6 bg-muted rounded w-32 animate-pulse"></div>
          <div className="h-8 bg-muted rounded w-24 animate-pulse"></div>
        </div>
        <div className="h-64 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  // Format dates for display
  const formattedData = trends.map(trend => ({
    ...trend,
    date: new Date(trend.date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }));

  return (
    <div className="bg-card rounded-lg border border-border p-6" data-testid="trend-chart">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold" data-testid="trend-chart-title">Sentiment Trends</h3>
        <select className="text-sm border border-border rounded-md px-3 py-1" data-testid="select-trend-period">
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              formatter={(value: number) => [`${value.toFixed(1)}%`, '']}
              labelStyle={{ color: '#374151' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '6px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="positive" 
              stroke="#10B981" 
              strokeWidth={2}
              dot={{ fill: '#10B981', strokeWidth: 2, r: 3 }}
              name="Positive"
            />
            <Line 
              type="monotone" 
              dataKey="neutral" 
              stroke="#6B7280" 
              strokeWidth={2}
              dot={{ fill: '#6B7280', strokeWidth: 2, r: 3 }}
              name="Neutral"
            />
            <Line 
              type="monotone" 
              dataKey="negative" 
              stroke="#EF4444" 
              strokeWidth={2}
              dot={{ fill: '#EF4444', strokeWidth: 2, r: 3 }}
              name="Negative"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
