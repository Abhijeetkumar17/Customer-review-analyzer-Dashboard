import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Review } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Eye, Flag, Star } from "lucide-react";
import { format } from "date-fns";

export default function ReviewsList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState("all");

  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ['/api/reviews/search', { q: searchQuery, sentiment: sentimentFilter }],
    queryFn: async ({ queryKey }) => {
      const [base, params] = queryKey as [string, { q: string; sentiment: string }];
      const searchParams = new URLSearchParams();
      if (params.q) searchParams.append('q', params.q);
      if (params.sentiment && params.sentiment !== "all") searchParams.append('sentiment', params.sentiment);
      
      const url = searchParams.toString() ? `${base}?${searchParams}` : base;
      const response = await fetch(url, { credentials: 'include' });
      if (!response.ok) throw new Error('Failed to fetch reviews');
      return response.json();
    },
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'sentiment-positive';
      case 'negative':
        return 'sentiment-negative';
      default:
        return 'sentiment-neutral';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border" data-testid="reviews-list-loading">
        <div className="p-6 border-b border-border">
          <div className="h-6 bg-muted rounded w-32 animate-pulse"></div>
        </div>
        <div className="divide-y divide-border">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="p-6 animate-pulse">
              <div className="h-4 bg-muted rounded w-48 mb-2"></div>
              <div className="h-16 bg-muted rounded mb-3"></div>
              <div className="h-3 bg-muted rounded w-32"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border" data-testid="reviews-list">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold" data-testid="reviews-list-title">Recent Reviews</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Input
                type="text"
                placeholder="Search reviews..."
                className="w-48"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-reviews"
              />
              <Button variant="outline" size="sm" data-testid="button-search">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
              <SelectTrigger className="w-48" data-testid="select-sentiment-filter">
                <SelectValue placeholder="All Sentiments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="filter-all">All Sentiments</SelectItem>
                <SelectItem value="positive" data-testid="filter-positive">Positive</SelectItem>
                <SelectItem value="neutral" data-testid="filter-neutral">Neutral</SelectItem>
                <SelectItem value="negative" data-testid="filter-negative">Negative</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {reviews && reviews.length === 0 ? (
        <div className="p-6 text-center text-muted-foreground" data-testid="no-reviews-message">
          No reviews found. Try adjusting your search or filters.
        </div>
      ) : (
        <div className="divide-y divide-border">
          {reviews?.map((review) => (
            <div 
              key={review.id} 
              className="p-6 hover:bg-muted/50 transition-colors"
              data-testid={`review-${review.id}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium" data-testid={`text-customer-name-${review.id}`}>
                      {review.customerName}
                    </h4>
                    <div className="flex items-center gap-1" data-testid={`rating-stars-${review.id}`}>
                      {renderStars(review.rating)}
                    </div>
                    <Badge 
                      className={`px-2 py-1 text-xs rounded-full border ${getSentimentColor(review.sentiment)}`}
                      data-testid={`sentiment-badge-${review.id}`}
                    >
                      {review.sentiment.charAt(0).toUpperCase() + review.sentiment.slice(1)}
                    </Badge>
                  </div>
                  <p 
                    className="text-muted-foreground mb-3"
                    data-testid={`text-review-content-${review.id}`}
                  >
                    "{review.reviewText}"
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span data-testid={`text-review-date-${review.id}`}>
                      {format(new Date(review.createdAt), 'MMM d, yyyy • h:mm a')}
                    </span>
                    <span data-testid={`text-confidence-${review.id}`}>
                      Confidence: {review.confidence}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid={`button-view-${review.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid={`button-flag-${review.id}`}
                  >
                    <Flag className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="p-6 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground" data-testid="pagination-info">
            Showing {reviews?.length || 0} reviews
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled data-testid="button-previous">
              Previous
            </Button>
            <Button variant="default" size="sm" data-testid="button-page-1">1</Button>
            <Button variant="outline" size="sm" data-testid="button-next">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
