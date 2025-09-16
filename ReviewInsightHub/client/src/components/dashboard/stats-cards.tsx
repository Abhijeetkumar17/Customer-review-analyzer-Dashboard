import { useQuery } from "@tanstack/react-query";
import { MessageSquare, ThumbsUp, Star, Reply } from "lucide-react";
import { type SentimentStats } from "@shared/schema";

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery<SentimentStats>({
    queryKey: ['/api/reviews/stats'],
  });

  if (isLoading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card rounded-lg border border-border p-6 animate-pulse">
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-8 bg-muted rounded mb-4"></div>
            <div className="h-4 bg-muted rounded w-24"></div>
          </div>
        ))}
      </div>
    );
  }

  const positivePercentage = stats.total > 0 ? ((stats.positive / stats.total) * 100).toFixed(1) : '0.0';
  const responseRate = '87.5'; // Mock response rate for demonstration

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="stats-cards">
      <div className="bg-card rounded-lg border border-border p-6" data-testid="card-total-reviews">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
            <p className="text-2xl font-bold" data-testid="text-total-reviews">{stats.total}</p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="text-blue-600 h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className="text-green-600 font-medium">+12.3%</span>
          <span className="text-muted-foreground ml-1">vs last month</span>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6" data-testid="card-positive-reviews">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Positive Reviews</p>
            <p className="text-2xl font-bold" data-testid="text-positive-reviews">{stats.positive}</p>
          </div>
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <ThumbsUp className="text-green-600 h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className="text-green-600 font-medium">{positivePercentage}%</span>
          <span className="text-muted-foreground ml-1">of total</span>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6" data-testid="card-average-rating">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
            <p className="text-2xl font-bold" data-testid="text-average-rating">{stats.averageRating}</p>
          </div>
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <Star className="text-yellow-600 h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className="text-green-600 font-medium">+0.2</span>
          <span className="text-muted-foreground ml-1">vs last month</span>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-6" data-testid="card-response-rate">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Response Rate</p>
            <p className="text-2xl font-bold" data-testid="text-response-rate">{responseRate}%</p>
          </div>
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <Reply className="text-purple-600 h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className="text-green-600 font-medium">+5.2%</span>
          <span className="text-muted-foreground ml-1">vs last month</span>
        </div>
      </div>
    </div>
  );
}
