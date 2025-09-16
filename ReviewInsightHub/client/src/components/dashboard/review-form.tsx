import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertReviewSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Send } from "lucide-react";

const formSchema = insertReviewSchema.extend({
  rating: z.number().min(1).max(5),
});

type FormData = z.infer<typeof formSchema>;

export default function ReviewForm() {
  const [predictedSentiment, setPredictedSentiment] = useState<{
    sentiment: string;
    confidence: number;
  } | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerName: "",
      rating: undefined as any,
      reviewText: "",
    },
  });

  const createReviewMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/reviews", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Review submitted successfully!",
        description: "Thank you for your feedback.",
      });
      form.reset();
      setPredictedSentiment(null);
      queryClient.invalidateQueries({ queryKey: ['/api/reviews'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reviews/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/reviews/trends'] });
    },
    onError: (error: any) => {
      toast({
        title: "Error submitting review",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const analyzeSentimentMutation = useMutation({
    mutationFn: async (text: string) => {
      const response = await apiRequest("POST", "/api/reviews/analyze", { text });
      return response.json();
    },
    onSuccess: (data) => {
      setPredictedSentiment(data);
    },
  });

  const handleTextChange = (text: string) => {
    if (text.length > 10) {
      analyzeSentimentMutation.mutate(text);
    } else {
      setPredictedSentiment(null);
    }
  };

  const onSubmit = (data: FormData) => {
    createReviewMutation.mutate(data);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6" data-testid="review-form">
      <h3 className="text-lg font-semibold mb-6" data-testid="form-title">Submit New Review</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="review-form-element">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="customerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Customer Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter customer name" 
                      {...field} 
                      data-testid="input-customer-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <Select 
                      value={field.value?.toString()} 
                      onValueChange={(value) => field.onChange(parseInt(value))}
                    >
                      <SelectTrigger data-testid="select-rating">
                        <SelectValue placeholder="Select rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5" data-testid="rating-5">⭐⭐⭐⭐⭐ (5 stars)</SelectItem>
                        <SelectItem value="4" data-testid="rating-4">⭐⭐⭐⭐ (4 stars)</SelectItem>
                        <SelectItem value="3" data-testid="rating-3">⭐⭐⭐ (3 stars)</SelectItem>
                        <SelectItem value="2" data-testid="rating-2">⭐⭐ (2 stars)</SelectItem>
                        <SelectItem value="1" data-testid="rating-1">⭐ (1 star)</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="reviewText"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Review Text</FormLabel>
                <FormControl>
                  <Textarea
                    rows={4}
                    placeholder="Write your review here..."
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      handleTextChange(e.target.value);
                    }}
                    data-testid="textarea-review-text"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center gap-4">
            <Button 
              type="submit" 
              disabled={createReviewMutation.isPending}
              data-testid="button-submit-review"
            >
              <Send className="mr-2 h-4 w-4" />
              {createReviewMutation.isPending ? "Submitting..." : "Submit Review"}
            </Button>

            {predictedSentiment && (
              <div className="text-sm text-muted-foreground flex items-center gap-2" data-testid="sentiment-prediction">
                <span>Predicted sentiment:</span>
                <Badge className={getSentimentColor(predictedSentiment.sentiment)}>
                  {predictedSentiment.sentiment}
                </Badge>
                <span className="text-xs">({predictedSentiment.confidence.toFixed(1)}% confidence)</span>
              </div>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
