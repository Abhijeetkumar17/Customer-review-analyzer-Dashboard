# Customer Review Dashboard

## Overview

This is a full-stack customer review analysis application that provides real-time sentiment analysis and analytics. The application allows users to submit customer reviews, automatically analyzes their sentiment using natural language processing, and presents comprehensive analytics through interactive charts and dashboards. Built with React/TypeScript frontend, Express.js backend, and designed for PostgreSQL database integration using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Framework**: Shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Charts**: Recharts library for interactive data visualizations (pie charts, line charts)

### Backend Architecture
- **Framework**: Express.js with TypeScript for RESTful API development
- **Database ORM**: Drizzle ORM configured for PostgreSQL with type-safe queries
- **Database Provider**: Neon Database serverless PostgreSQL integration
- **Sentiment Analysis**: Sentiment.js library for natural language processing
- **Development Server**: Custom Vite integration for hot module replacement in development
- **Session Management**: connect-pg-simple for PostgreSQL-backed sessions

### Data Storage
- **Primary Database**: PostgreSQL with Drizzle ORM for schema management
- **Schema Design**: Single reviews table with customer information, ratings, review text, sentiment analysis results, and timestamps
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **In-Memory Fallback**: Memory storage implementation for development and testing scenarios

### API Design
- **RESTful Endpoints**: 
  - GET /api/reviews - Retrieve all reviews with sorting
  - GET /api/reviews/stats - Get sentiment statistics and metrics
  - GET /api/reviews/trends - Get historical trend data
  - GET /api/reviews/search - Search and filter reviews
  - POST /api/reviews - Submit new reviews with automatic sentiment analysis
- **Data Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error handling middleware with structured responses

### Key Features
- **Real-time Sentiment Analysis**: Automatic sentiment classification (positive, negative, neutral) with confidence scoring
- **Interactive Analytics Dashboard**: Charts showing sentiment distribution, trends over time, and key metrics
- **Review Management**: Submit, search, and filter customer reviews
- **Responsive Design**: Mobile-first design with adaptive layouts
- **Type Safety**: End-to-end TypeScript integration with shared schema validation

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production database
- **Drizzle Kit**: Database migration and schema management tools

### UI and Styling
- **Shadcn/ui**: Complete UI component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI components for complex interactions
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

### Data and Analytics
- **TanStack Query**: Server state management and caching
- **Recharts**: React charting library for data visualization
- **Sentiment.js**: Natural language processing for sentiment analysis
- **Date-fns**: Date manipulation and formatting utilities

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration and error handling