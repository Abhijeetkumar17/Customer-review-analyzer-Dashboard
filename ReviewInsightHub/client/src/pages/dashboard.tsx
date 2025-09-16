import Sidebar from "@/components/dashboard/sidebar";
import StatsCards from "@/components/dashboard/stats-cards";
import SentimentChart from "@/components/dashboard/sentiment-chart";
import TrendChart from "@/components/dashboard/trend-chart";
import ReviewForm from "@/components/dashboard/review-form";
import ReviewsList from "@/components/dashboard/reviews-list";
import { Clock } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-background text-foreground" data-testid="dashboard-container">
      <Sidebar />
      
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4" data-testid="dashboard-header">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold" data-testid="header-title">Customer Review Dashboard</h2>
              <p className="text-muted-foreground mt-1" data-testid="header-subtitle">
                Analyze and track customer sentiment in real-time
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="last-updated">
                <Clock className="h-4 w-4" />
                <span>Last updated: 2 minutes ago</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <StatsCards />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SentimentChart />
            <TrendChart />
          </div>

          {/* Review Submission Form */}
          <ReviewForm />

          {/* Recent Reviews List */}
          <ReviewsList />
        </div>
      </div>
    </div>
  );
}
