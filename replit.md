# Overview

Netro Construction Group is a full-stack web application built for a fictional Turkish construction company. The application showcases the company's projects, services, corporate information, and news updates through a modern, professional interface. It features a comprehensive content management system with separate sections for ongoing and completed projects, company news, service offerings, and contact functionality.

The application is designed as a corporate website with Turkish language content, featuring a construction industry-focused design with professional styling and responsive layouts. It includes project galleries, detailed project information, company profiles, and integrated contact forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming and responsive design
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility and consistency
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture  
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript for end-to-end type safety
- **Data Layer**: In-memory storage implementation with interface abstraction for future database integration
- **API Design**: RESTful endpoints for projects, news, and contact management
- **Development**: Hot module replacement and development middleware integration

## Database & Storage
- **Current**: In-memory storage with sample data initialization
- **Schema**: Drizzle ORM with PostgreSQL dialect configuration ready for production database
- **Structure**: Separate tables for projects, news, and contact submissions with proper relationships
- **Migration**: Drizzle-kit configured for schema migrations when database is connected

## Styling & Design System
- **Color Palette**: Custom Netro brand colors (primary green, secondary blue, accent orange)
- **Typography**: Poppins font for headings, Inter for body text
- **Components**: Comprehensive UI component system with consistent styling
- **Responsive**: Mobile-first approach with breakpoint-based layouts
- **Theme**: CSS custom properties for maintainable color and spacing systems

# External Dependencies

## Core Framework Dependencies
- **React & TypeScript**: Frontend framework with type safety
- **Express.js**: Backend server framework  
- **Vite**: Build tool and development server
- **Wouter**: Lightweight client-side routing

## UI & Styling Libraries
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for component variant management

## Data Management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation and schema definition
- **Drizzle ORM**: Type-safe database ORM (configured for PostgreSQL)

## Development Tools
- **Replit Integration**: Development environment plugins and error handling
- **PostCSS & Autoprefixer**: CSS processing and browser compatibility
- **TypeScript**: Static type checking across frontend and backend

## Production Database (Configured)
- **Neon Database**: Serverless PostgreSQL database (connection ready)
- **Drizzle Kit**: Database migrations and schema management
- **Connection Pooling**: Built-in connection management for production scaling