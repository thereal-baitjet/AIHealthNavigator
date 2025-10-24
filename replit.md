# AI Health Navigator

## Overview

AI Health Navigator is a mobile-first web application that helps U.S. consumers find affordable healthcare options by analyzing symptoms, providing care recommendations, and displaying estimated costs based on insurance coverage. The application uses AI to triage symptoms, assess urgency levels, and match users with appropriate care providers (telehealth, urgent care, primary care, or emergency services) in their area.

## Recent Changes (October 23, 2025)

**Legal Disclaimer and Warning Banner Added:**
- Added fixed warning banner at the top of all pages: "WARNING: Do not enter identifiable information. We are testing this app and are not HIPAA compliant. This is for educational and testing purposes only."
- Warning banner is fixed-position with bright yellow background for maximum visibility
- Warning remains visible while scrolling on all pages
- Added disclaimer throughout the application: "This app is for informational and educational purposes only and does not store or process identifiable health data. It is not a medical service or HIPAA-covered entity."
- Disclaimer appears in home page footer (Legal section)
- Disclaimer appears on analyze page before symptom submission (step 3)
- Clarifies data privacy, HIPAA non-compliance, and legal status to users

**Google Places API Integration for Real Local Provider Search:**
- Integrated Google Places API (New) for real-time local healthcare provider search
- Geocoding service converts ZIP codes to geographic coordinates for accurate proximity search
- Real provider data includes actual facility names, addresses, distances, ratings, and contact information
- Intelligent provider filtering based on urgency level (Emergency → hospitals, High → urgent care, Low → primary care)
- Robust fallback system: uses mock data when API fails to ensure users always see provider options
- Telehealth providers always included (Teladoc, MDLive, Doctor On Demand) regardless of location
- API key securely managed via Replit Secrets
- Tested successfully with NYC (10001) and LA (90210) ZIP codes showing real facilities

**User Authentication & Saved Analyses Feature Implemented:**
- Integrated Replit Auth (OpenID Connect) for secure user authentication
- Created PostgreSQL database with users, sessions, and saved_analyses tables
- Added user profile management and session handling
- Implemented analysis history feature allowing users to save and review past symptom analyses
- Updated UI with login/logout buttons, user avatar display, and history navigation
- All authentication endpoints protected with token refresh mechanism

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and modern component patterns
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing with routes: / (home), /analyze (symptom form), /history (saved analyses)
- Protected routes using useAuth hook for authentication state management

**UI Component System**
- Shadcn/ui component library built on Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Material Design-inspired design system prioritizing trust, clarity, and accessibility
- Custom color palette supporting light/dark modes with HSL-based theming
- Typography system using Inter (body) and DM Sans (headings) from Google Fonts

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- React Hook Form with Zod resolver for form validation and state
- Local component state using React hooks for UI-specific concerns

**Design Principles**
- Mobile-first responsive design with WCAG AA accessibility compliance
- High contrast ratios and touch-friendly UI elements (minimum 44px touch targets)
- Healthcare-appropriate professional aesthetic emphasizing credibility
- Progressive disclosure pattern for symptom analysis workflow

### Backend Architecture

**Server Framework**
- Express.js running on Node.js for REST API endpoints
- TypeScript for end-to-end type safety with shared schema definitions
- ESM modules throughout the codebase for modern JavaScript standards

**API Design**
- RESTful API structure with JSON request/response format
- Primary endpoint: `/api/analyze-symptoms` accepting symptom descriptions, ZIP codes, and insurance information
- Request validation using Zod schemas shared between client and server
- Structured error handling with appropriate HTTP status codes

**AI Integration**
- OpenAI GPT-5 integration for symptom analysis and care recommendations
- Replit AI Integrations service providing OpenAI-compatible API access
- Structured system prompt engineering to ensure consistent medical triage responses
- JSON-formatted AI responses validated against schema to ensure data integrity

**Data Layer**
- PostgreSQL database with Drizzle ORM for production-ready persistence
- Database tables: users, sessions (for auth), saved_analyses (user history)
- Type-safe database queries with Drizzle's query builder
- Database migrations managed via `npm run db:push`
- Proper relations defined between users and their saved analyses

### External Dependencies

**AI Services**
- OpenAI API (GPT-5 model) via Replit AI Integrations for symptom analysis
- System prompts configured to provide medical triage advice (not diagnosis)
- JSON response format ensuring structured, parseable output

**Database (Ready for Integration)**
- PostgreSQL via Neon Database serverless driver
- Drizzle ORM for type-safe database queries and migrations
- Connection pooling through `@neondatabase/serverless` package
- Environment variable `DATABASE_URL` required when database is provisioned

**UI Component Libraries**
- Radix UI primitives for 25+ accessible component patterns
- Lucide React for consistent iconography
- Embla Carousel for touch-friendly carousels
- React Hook Form for performant form handling
- Class Variance Authority for component variant management

**Development Tools**
- Replit-specific plugins for error overlay and development banner
- PostCSS with Tailwind CSS and Autoprefixer for CSS processing
- ESBuild for production bundling of server code
- TSX for TypeScript execution in development

**Google Places API Integration**
- Google Geocoding API for converting ZIP codes to latitude/longitude coordinates
- Google Places API (New) for searching nearby healthcare facilities (hospitals, doctors, pharmacies)
- Real-time provider data with names, addresses, ratings, phone numbers, and websites
- Distance calculations from user location to each provider
- Intelligent search radius: 5 miles (standard) to 10 miles (emergency)
- Provider types searched: hospital, doctor, pharmacy based on urgency level
- Robust fallback to mock data when API unavailable or returns no results
- API key stored securely in Replit Secrets as `GOOGLE_PLACES_API_KEY`
- Cost estimation based on insurance type and provider category

**Deployment Considerations**
- Vite production build outputs to `dist/public`
- Server code bundled with esbuild to `dist/index.js`
- Static file serving in production mode
- Environment-based configuration for development vs. production