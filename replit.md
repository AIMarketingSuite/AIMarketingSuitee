# AI Marketing Automation Platform

## Overview

This is a full-stack AI Marketing Automation platform that helps businesses create, manage, and optimize marketing campaigns using artificial intelligence. The platform provides automated campaign creation, audience segmentation, analytics dashboards, and AI-driven content recommendations with integrated PayPal payment processing for subscription management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Form Handling**: React Hook Form with Zod schema validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API endpoints with structured route organization
- **Authentication**: Replit Auth integration using OpenID Connect for secure user management
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple

### Data Storage Architecture
- **Database**: PostgreSQL with Neon serverless for scalable cloud hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Comprehensive relational schema including users, subscriptions, campaigns, contacts, and analytics
- **Connection**: Connection pooling with @neondatabase/serverless for optimal performance

### Payment Processing
- **Provider**: PayPal Server SDK integration for subscription and one-time payments
- **Environment**: Configurable sandbox/production environments
- **Security**: Server-side payment processing with proper credential management
- **Features**: Support for multiple subscription plans (Starter, Professional, Enterprise)

### Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect protocol
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Security**: HTTP-only cookies, CSRF protection, and secure session management
- **User Management**: Automatic user creation and profile management

### Development & Build Tools
- **Build System**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement with Vite middleware integration
- **TypeScript**: Strict type checking across client, server, and shared code
- **Code Organization**: Monorepo structure with shared schemas and utilities

### Application Features
- **Campaign Management**: Create, schedule, and manage marketing campaigns with AI assistance
- **Contact Management**: Import, segment, and organize customer contacts
- **Analytics Dashboard**: Real-time performance metrics and AI-driven insights
- **Subscription Management**: Multi-tier pricing with PayPal integration
- **Responsive Design**: Mobile-first responsive interface with dark/light theme support

## External Dependencies

- **Database**: Neon PostgreSQL for serverless database hosting
- **Payment Processing**: PayPal Server SDK for payment and subscription management
- **Authentication**: Replit Auth service for user authentication and management
- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS for utility-first styling approach
- **Development**: Replit development environment with integrated tooling