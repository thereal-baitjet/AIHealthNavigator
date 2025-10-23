# AI Health Navigator

## Overview

AI Health Navigator is a mobile-first web application that helps U.S. consumers find affordable healthcare options by analyzing symptoms, providing care recommendations, and displaying estimated costs based on insurance coverage. The application uses AI to triage symptoms, assess urgency levels, and match users with appropriate care providers (telehealth, urgent care, primary care, or emergency services) in their area.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and modern component patterns
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (replacing heavier alternatives like React Router)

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
- In-memory storage (MemStorage) for symptom analysis results during MVP phase
- Drizzle ORM configured for PostgreSQL with migration support
- Schema definitions in TypeScript using Drizzle's type-safe query builder
- Database provisioning ready but currently using memory storage for rapid iteration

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

**Third-Party Data (Mock Implementation)**
- Healthcare provider directory (currently mocked with sample data)
- ZIP code to location mapping for provider proximity
- Insurance cost estimation (templated estimates based on care type)
- Future integration planned for real provider databases and insurance APIs

**Deployment Considerations**
- Vite production build outputs to `dist/public`
- Server code bundled with esbuild to `dist/index.js`
- Static file serving in production mode
- Environment-based configuration for development vs. production