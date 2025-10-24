# AI Health Navigator

## Overview

AI Health Navigator is a mobile-first web application that helps U.S. consumers find affordable healthcare options by analyzing symptoms, providing care recommendations, and displaying estimated costs based on insurance coverage. The application uses AI to triage symptoms, assess urgency levels, and match users with appropriate care providers (telehealth, urgent care, primary care, or emergency services) in their area.

## Recent Changes (October 24, 2025)

**Educational Resources Feature - Original Feature (October 24, 2025):**
- Added curated educational resource links from credible medical sources (Mayo Clinic, CDC, MedlinePlus, Harvard Health, NIH/NIMH)
- AI now identifies relevant medical topics from symptom analysis (fever, headache, chest pain, infection, etc.)
- Smart resource matching algorithm maps AI-identified topics to appropriate articles
- New "Learn more about your symptoms" section in results page displays up to 4 relevant articles
- Each resource includes: title, source, description, and external link to trusted medical content
- Runtime guards ensure graceful fallback to general resources if AI response format varies
- Resources enhance educational value beyond symptom triage
- All links open in new tabs with proper security (rel="noopener noreferrer")
- Architect reviewed with PASS rating; end-to-end testing confirms feature works correctly

**Major UX Enhancement - Conversational Interface (October 24, 2025):**
- Created AI Avatar component with animated sparkle effect to add personality and branding
- Redesigned analyze page with conversational greeting: "Hi there! I'm your AI Health Navigator"
- Added quick-start example symptom buttons (headache, chest pain, fever, injury, breathing issues) for easier user onboarding
- Implemented enhanced loading states with animated overlay showing real-time progress indicators
- Improved results page with conversational language ("Here's what I found for you")
- Added accessibility improvements: aria-live announcements for loading states, aria-labels for progress indicators
- All changes maintain mobile-first responsive design with touch-friendly interactions
- End-to-end testing confirms full user flow works correctly from home → analyze → results → reset
- Architect reviewed and approved with PASS rating

**Authentication Completely Removed to Avoid HIPAA Compliance:**
- Removed all user authentication features (Replit Auth, login/logout, user accounts)
- Removed saved analysis history feature and /history page route
- Dropped all database tables (users, sessions, saved_analyses) - app is now fully stateless
- Removed save analysis functionality from results page
- Application is now completely anonymous - no user tracking, no data persistence of symptom analyses
- Design decision: Linking symptoms to user identities (even with ZIP code) creates Protected Health Information (PHI) requiring HIPAA compliance
- App now operates as a stateless analysis tool: accepts symptoms → provides recommendations → session ends
- Three levels of legal protection remain: (1) Fixed warning banner, (2) Pre-submission disclaimer, (3) Footer disclaimer

**Google Places API Integration for Real Local Provider Search:**
- Integrated Google Places API (New) for real-time local healthcare provider search
- Geocoding service converts ZIP codes to geographic coordinates for accurate proximity search
- Real provider data includes actual facility names, addresses, distances, ratings, and contact information
- Intelligent provider filtering based on urgency level (Emergency → hospitals, High → urgent care, Low → primary care)
- Robust fallback system: uses mock data when API fails to ensure users always see provider options
- Telehealth providers always included (Teladoc, MDLive, Doctor On Demand) regardless of location
- API key securely managed via Replit Secrets
- Tested successfully with NYC (10001) and LA (90210) ZIP codes showing real facilities

**Legal Disclaimers:**
- Disclaimer throughout the application: "This app is for informational and educational purposes only and does not store or process identifiable health data. It is not a medical service or HIPAA-covered entity."
- Disclaimer appears in home page footer (Legal section)
- Disclaimer appears on analyze page before symptom submission (step 3)
- Note: Yellow warning banner removed as app is not subject to HIPAA (not a covered entity or business associate)

**Comprehensive Privacy Policy (October 24, 2025):**
- Dedicated privacy policy page at /privacy with 10 detailed sections
- **Prominently accessible via header navigation on all pages** (sticky top button)
- Explicitly states what data is collected: symptoms, ZIP code, insurance type (in-memory only)
- Details how data is used: AI analysis, provider search, cost estimation
- Lists all third-party data sharing: OpenAI (symptoms only), Google Places (ZIP only), Replit (server logs)
- Explains zero retention policy: automatic deletion after each session
- Clear instructions for revoking consent: simply close browser tab or start new analysis
- Links to third-party privacy policies (OpenAI, Google, Replit)
- HIPAA non-compliance notice prominently displayed
- Also accessible from home page footer link

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and modern component patterns
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing with routes: / (home), /analyze (symptom form), /privacy (privacy policy)
- Fully stateless application - no user authentication or data persistence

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
- Stateless architecture - no data persistence to avoid creating PHI
- No database tables for users or symptom analyses
- PostgreSQL available for future non-PHI features if needed
- Application processes requests in-memory only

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