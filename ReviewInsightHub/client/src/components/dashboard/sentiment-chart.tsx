import { useQuery } from "@tanstack/react-query";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { type SentimentStats } from "@shared/schema";

const COLORS = {
  positive: '#10B981',
  neutral: '#6B7280', 
  negative: '#EF4444'
};

export default function SentimentChart() {
  const { data: stats, isLoading } = useQuery<SentimentStats>({
    queryKey: ['/api/reviews/stats'],
  });

  if (isLoading || !stats) {
    return (
      <div className="bg-card rounded-lg border border-border p-6" data-testid="sentiment-chart-loading">
        <div className="flex items-center justify-between mb-6">
          <div className="h-6 bg-muted rounded w-40 animate-pulse"></div>
          <div className="h-8 bg-muted rounded w-32 animate-pulse"></div>
        </div>
        <div className="h-64 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  const chartData = [
    { name: 'Positive', value: stats.positive, color: COLORS.positive },
    { name: 'Neutral', value: stats.neutral, color: COLORS.neutral },
    { name: 'Negative', value: stats.negative, color: COLORS.negative }
  ];

  const positivePercentage = stats.total > 0 ? ((stats.positive / stats.total) * 100).toFixed(1) : '0.0';
  const neutralPercentage = stats.total > 0 ? ((stats.neutral / stats.total) * 100).toFixed(1) : '0.0';
  const negativePercentage = stats.total > 0 ? ((stats.negative / stats.total) * 100).toFixed(1) : '0.0';

  return (
    <div className="bg-card rounded-lg border border-border p-6" data-testid="sentiment-chart">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold" data-testid="sentiment-chart-title">Sentiment Distribution</h3>
        <select className="text-sm border border-border rounded-md px-3 py-1" data-testid="select-time-period">
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>Last 90 days</option>
        </select>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center" data-testid="sentiment-positive-stats">
          <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Positive</p>
          <p className="font-semibold" data-testid="text-positive-percentage">{positivePercentage}%</p>
        </div>
        <div className="text-center" data-testid="sentiment-neutral-stats">
          <div className="w-3 h-3 bg-gray-400 rounded-full mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Neutral</p>
          <p className="font-semibold" data-testid="text-neutral-percentage">{neutralPercentage}%</p>
        </div>
        <div className="text-center" data-testid="sentiment-negative-stats">
          <div className="w-3 h-3 bg-red-500 rounded-full mx-auto mb-2"></div>
          <p className="text-sm text-muted-foreground">Negative</p>
          <p className="font-semibold" data-testid="text-negative-percentage">{negativePercentage}%</p>
        </div>
      </div>
    </div>
  );
}
