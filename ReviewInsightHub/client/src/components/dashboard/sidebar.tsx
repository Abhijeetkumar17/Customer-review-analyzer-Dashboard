import { BarChart3, MessageSquare, PlusCircle, TrendingUp, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <nav className="w-64 bg-card border-r border-border px-4 py-6 hidden lg:block" data-testid="sidebar">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <TrendingUp className="text-primary-foreground text-sm h-4 w-4" />
        </div>
        <h1 className="text-lg font-semibold" data-testid="app-title">Review Analyzer</h1>
      </div>
      
      <div className="space-y-2">
        <a 
          href="#dashboard" 
          className="flex items-center gap-3 px-3 py-2 rounded-md bg-primary/10 text-primary font-medium"
          data-testid="nav-dashboard"
        >
          <BarChart3 className="w-4 h-4" />
          Dashboard
        </a>
        <a 
          href="#reviews" 
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground"
          data-testid="nav-reviews"
        >
          <MessageSquare className="w-4 h-4" />
          All Reviews
        </a>
        <a 
          href="#submit" 
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground"
          data-testid="nav-submit"
        >
          <PlusCircle className="w-4 h-4" />
          Submit Review
        </a>
        <a 
          href="#analytics" 
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground"
          data-testid="nav-analytics"
        >
          <TrendingUp className="w-4 h-4" />
          Analytics
        </a>
        <a 
          href="#settings" 
          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted text-muted-foreground"
          data-testid="nav-settings"
        >
          <Settings className="w-4 h-4" />
          Settings
        </a>
      </div>
    </nav>
  );
}
