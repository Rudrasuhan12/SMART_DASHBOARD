# CCTNS Police Analytics Dashboard - Good Work Recognition Portal

## Overview

This is a comprehensive analytics dashboard designed for tracking and recognizing police district performance across India. The system monitors various special enforcement drives (NBW execution, illegal firearms, narcotics, sand mining, missing persons, anti-socials, pending cases) and conviction records to identify and celebrate good work by police districts.

The application provides data visualization, comparison tools, leaderboards, and reporting capabilities to help supervisors and administrators make data-driven decisions for performance recognition and awards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**Routing**: Wouter for lightweight client-side routing with the following pages:
- Dashboard (home) - Overview with KPIs and leaderboards
- Districts - District-wise performance comparison
- Drives - Analytics for 7 different drive types
- Convictions - Conviction tracking and statistics
- Reports - Report generation interface
- Upload - Data upload functionality

**UI Component System**: Shadcn/ui (Carbon Design System inspired) with Radix UI primitives
- Design approach follows IBM's Carbon Design System principles for enterprise/government contexts
- Typography uses IBM Plex Sans and IBM Plex Mono fonts
- New York style variant with neutral base color
- Custom styling via CSS variables for theming (light/dark mode support)
- Tailwind CSS for utility-first styling

**State Management**: 
- TanStack Query (React Query) for server state management and caching
- Local React state for UI interactions
- No global state management library (Redux/Zustand) - relies on React Query's built-in caching

**Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**: RESTful endpoints organized by feature:
- `/api/dashboard/*` - Dashboard summary and aggregated metrics
- `/api/districts/*` - District performance data
- `/api/drives/*` - Drive-specific statistics
- `/api/convictions/*` - Conviction records
- `/api/upload` - File upload for data ingestion

**Development Setup**: 
- Vite middleware mode for HMR during development
- Separate production build process using esbuild for server bundling
- Custom request logging middleware for API monitoring

### Data Storage

**Database**: PostgreSQL (Neon serverless) via Drizzle ORM
- Schema defined in `shared/schema.ts` for type safety across client/server
- Drizzle Kit for migrations management
- Connection pooling via @neondatabase/serverless

**Database Schema Design**:
- `districts` - Master table for police districts
- Drive-specific tables for each enforcement type:
  - `nbw_drives` - Non-Bailable Warrant execution tracking
  - `firearms_drives` - Illegal firearms seizure data
  - `narcotics_drives` - Narcotics enforcement
  - `sand_mining_drives` - Sand mining prevention
  - `missing_persons_drives` - Missing persons recovery
  - `criminal_drives` - Anti-social element tracking
  - `pending_cases_drives` - Pending case disposal
- `convictions` - Court conviction records
- All drive tables follow monthly tracking with district association

**Type Safety Strategy**: 
- Shared schema definitions using Drizzle-Zod for runtime validation
- TypeScript types generated from database schema
- Common types for dashboard aggregations (DashboardSummary, DistrictPerformance, DriveStatistics)

### External Dependencies

**UI Component Libraries**:
- Radix UI - Headless accessible components (@radix-ui/react-*)
- Lucide React - Icon system
- Recharts - Data visualization/charting
- class-variance-authority & clsx - CSS class management
- tailwind-merge - Tailwind class conflict resolution

**Data & Forms**:
- TanStack Query v5 - Server state management
- React Hook Form - Form state and validation
- Zod - Schema validation
- date-fns - Date manipulation

**File Upload**:
- Multer - Multipart form data handling for file uploads
- Files stored in memory for processing

**Session Management**:
- connect-pg-simple - PostgreSQL session store (configured but not actively used in current routes)

**Build & Development Tools**:
- Vite - Frontend build tool and dev server
- esbuild - Backend bundling for production
- TypeScript - Type safety
- Tailwind CSS - Utility-first styling with PostCSS
- @replit/vite-plugin-* - Replit-specific development plugins (cartographer, dev banner, runtime error overlay)

**Database Tools**:
- Drizzle ORM - Type-safe database queries
- Drizzle Kit - Schema migrations
- @neondatabase/serverless - PostgreSQL driver for Neon

**Design System**:
- IBM Plex Sans/Mono fonts (via Google Fonts CDN)
- Carbon Design System principles applied through Shadcn/ui customization
- Custom theme variables for government/institutional aesthetic