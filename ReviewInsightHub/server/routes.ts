import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema } from "@shared/schema";
import { z } from "zod";
import Sentiment from "sentiment";

const sentiment = new Sentiment();

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getAllReviews();
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  // Get sentiment statistics
  app.get("/api/reviews/stats", async (req, res) => {
    try {
      const stats = await storage.getSentimentStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  // Get trend data
  app.get("/api/reviews/trends", async (req, res) => {
    try {
      const days = parseInt(req.query.days as string) || 30;
      const trends = await storage.getTrendData(days);
      res.json(trends);
    } catch (error) {
      console.error("Error fetching trends:", error);
      res.status(500).json({ error: "Failed to fetch trend data" });
    }
  });

  // Search reviews
  app.get("/api/reviews/search", async (req, res) => {
    try {
      const query = req.query.q as string || "";
      const sentimentFilter = req.query.sentiment as string || undefined;
      const results = await storage.searchReviews(query, sentimentFilter);
      res.json(results);
    } catch (error) {
      console.error("Error searching reviews:", error);
      res.status(500).json({ error: "Failed to search reviews" });
    }
  });

  // Create new review
  app.post("/api/reviews", async (req, res) => {
    try {
      const validatedData = insertReviewSchema.parse(req.body);
      
      // Perform sentiment analysis
      const analysis = sentiment.analyze(validatedData.reviewText);
      
      // Determine sentiment based on score
      let sentimentLabel: string;
      if (analysis.score > 0) {
        sentimentLabel = 'positive';
      } else if (analysis.score < 0) {
        sentimentLabel = 'negative';
      } else {
        sentimentLabel = 'neutral';
      }

      // Calculate confidence (normalized from sentiment library's score)
      const confidence = Math.min(95, Math.max(50, Math.abs(analysis.score) * 10 + 60));

      const review = await storage.createReview({
        ...validatedData,
        sentiment: sentimentLabel,
        confidence: Math.round(confidence * 100) / 100,
      });

      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid review data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create review" });
      }
    }
  });

  // Analyze sentiment for preview (real-time prediction)
  app.post("/api/reviews/analyze", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== 'string') {
        return res.status(400).json({ error: "Text is required" });
      }

      const analysis = sentiment.analyze(text);
      
      let sentimentLabel: string;
      if (analysis.score > 0) {
        sentimentLabel = 'positive';
      } else if (analysis.score < 0) {
        sentimentLabel = 'negative';
      } else {
        sentimentLabel = 'neutral';
      }

      const confidence = Math.min(95, Math.max(50, Math.abs(analysis.score) * 10 + 60));

      res.json({
        sentiment: sentimentLabel,
        confidence: Math.round(confidence * 100) / 100,
        score: analysis.score
      });
    } catch (error) {
      console.error("Error analyzing sentiment:", error);
      res.status(500).json({ error: "Failed to analyze sentiment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
