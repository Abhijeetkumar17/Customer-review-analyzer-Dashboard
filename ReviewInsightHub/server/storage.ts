import { type Review, type InsertReview, type SentimentStats, type TrendData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Reviews
  createReview(review: InsertReview & { sentiment: string; confidence: number }): Promise<Review>;
  getAllReviews(): Promise<Review[]>;
  getReviewById(id: string): Promise<Review | undefined>;
  
  // Analytics
  getSentimentStats(): Promise<SentimentStats>;
  getTrendData(days: number): Promise<TrendData[]>;
  searchReviews(query: string, sentiment?: string): Promise<Review[]>;
}

export class MemStorage implements IStorage {
  private reviews: Map<string, Review>;

  constructor() {
    this.reviews = new Map();
  }

  async createReview(insertReview: InsertReview & { sentiment: string; confidence: number }): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      confidence: insertReview.confidence.toString(),
      createdAt: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async getAllReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getReviewById(id: string): Promise<Review | undefined> {
    return this.reviews.get(id);
  }

  async getSentimentStats(): Promise<SentimentStats> {
    const reviews = Array.from(this.reviews.values());
    const total = reviews.length;
    
    if (total === 0) {
      return {
        total: 0,
        positive: 0,
        neutral: 0,
        negative: 0,
        averageRating: 0,
      };
    }

    const positive = reviews.filter(r => r.sentiment === 'positive').length;
    const neutral = reviews.filter(r => r.sentiment === 'neutral').length;
    const negative = reviews.filter(r => r.sentiment === 'negative').length;
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / total;

    return {
      total,
      positive,
      neutral,
      negative,
      averageRating: Math.round(averageRating * 10) / 10,
    };
  }

  async getTrendData(days: number = 30): Promise<TrendData[]> {
    const reviews = Array.from(this.reviews.values());
    const now = new Date();
    const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
    
    const filteredReviews = reviews.filter(r => 
      new Date(r.createdAt) >= startDate
    );

    // Group by date
    const groupedByDate: { [key: string]: Review[] } = {};
    filteredReviews.forEach(review => {
      const date = new Date(review.createdAt).toISOString().split('T')[0];
      if (!groupedByDate[date]) {
        groupedByDate[date] = [];
      }
      groupedByDate[date].push(review);
    });

    // Calculate percentages for each date
    const trendData: TrendData[] = [];
    for (let i = 0; i < days; i++) {
      const date = new Date(startDate.getTime() + (i * 24 * 60 * 60 * 1000));
      const dateStr = date.toISOString().split('T')[0];
      const dayReviews = groupedByDate[dateStr] || [];
      const total = dayReviews.length;

      if (total === 0) {
        trendData.push({
          date: dateStr,
          positive: 0,
          neutral: 0,
          negative: 0,
        });
      } else {
        const positive = (dayReviews.filter(r => r.sentiment === 'positive').length / total) * 100;
        const neutral = (dayReviews.filter(r => r.sentiment === 'neutral').length / total) * 100;
        const negative = (dayReviews.filter(r => r.sentiment === 'negative').length / total) * 100;

        trendData.push({
          date: dateStr,
          positive: Math.round(positive * 10) / 10,
          neutral: Math.round(neutral * 10) / 10,
          negative: Math.round(negative * 10) / 10,
        });
      }
    }

    return trendData;
  }

  async searchReviews(query: string, sentiment?: string): Promise<Review[]> {
    const reviews = Array.from(this.reviews.values());
    return reviews.filter(review => {
      const matchesQuery = !query || 
        review.customerName.toLowerCase().includes(query.toLowerCase()) ||
        review.reviewText.toLowerCase().includes(query.toLowerCase());
      
      const matchesSentiment = !sentiment || review.sentiment === sentiment;

      return matchesQuery && matchesSentiment;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export const storage = new MemStorage();
