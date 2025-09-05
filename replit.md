# Overview

This is a corporate website for A1 Engenharia e Segurança Ocupacional, a Brazilian engineering and occupational safety company. The application serves as a professional institutional site showcasing the company's services in mechanical engineering, structural projects, and workplace safety consulting. It features a modern, responsive design with sections for services, blog posts, client testimonials, and contact forms.

# User Preferences

Preferred communication style: Simple, everyday language.

# Recent Changes

- September 04, 2025: Updated with new professional A1 logo (3D golden design with safety helmet)
- Created clients/partners section with rotating company logos and statistics
- Enhanced social sharing system with comprehensive platform support (Facebook, Twitter, LinkedIn, WhatsApp, Email)
- Created professional photo gallery with 6 high-quality representative images
- Added comprehensive SEO optimization with Open Graph, Twitter Cards, LinkedIn, WhatsApp meta tags
- Enhanced Schema.org structured data for better search engine visibility
- Updated production build and cPanel deployment package with complete installation guide
- September 03, 2025: Added specialized engineering services to match company scope
- Updated services to include:
  - Consultoria em Segurança e Saúde Ocupacional
  - Treinamentos e Capacitação
  - Perícia Trabalhista e Previdenciária  
  - Projetos de Linha de Vida e Proteção Contra Quedas
  - Análise de Risco em Máquinas - NR 12 e NBR 12100
  - Engenharia Estrutural - Aço e Madeira
- Created production build ready for cPanel deployment
- Optimized color scheme for better contrast (yellow-600/black combination)
- Package complete with installation instructions

# System Architecture

## Frontend Architecture

The frontend is built with React 18 and TypeScript, using a modern component-based architecture:

- **React with TypeScript**: Provides type safety and modern React patterns
- **Vite**: Build tool and development server for fast hot module replacement
- **Wouter**: Lightweight routing library for single-page navigation
- **TanStack Query**: Data fetching and caching for API interactions
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Shadcn/ui Components**: Pre-built, accessible React components with Radix UI primitives
- **React Hook Form + Zod**: Form validation and schema validation

The application follows a single-page architecture with smooth scrolling between sections rather than traditional page routing. Components are organized by feature (hero, services, blog, testimonials, contact) with shared UI components.

## Backend Architecture

The backend uses Express.js with TypeScript in an ESM module setup:

- **Express.js**: RESTful API server handling HTTP requests
- **In-Memory Storage**: Currently uses a memory-based storage implementation with interfaces for future database integration
- **Drizzle ORM**: Database toolkit configured for PostgreSQL with schema definitions
- **Zod Validation**: Request validation using shared schemas between frontend and backend
- **Session Management**: Configured with connect-pg-simple for PostgreSQL session storage

The API follows RESTful patterns with endpoints for services, blog posts, testimonials, and contact form submissions. Error handling middleware provides consistent error responses.

## Data Storage

The application is designed with a flexible data layer:

- **Database Schema**: Defined using Drizzle ORM with PostgreSQL dialect
- **Tables**: Services, posts, testimonials, and contacts with proper relationships
- **Migrations**: Configured through Drizzle Kit for schema management
- **Storage Interface**: Abstracted storage layer allowing easy swapping between implementations

Current implementation uses in-memory storage with realistic company data including 6 specialized engineering services, 3 technical blog posts, and 3 client testimonials. The schema and interfaces are prepared for PostgreSQL integration.

## Production Deployment

- **Build System**: Vite for frontend optimization and esbuild for backend compilation
- **cPanel Package**: Ready-to-deploy package in `cpanel-deploy/` folder
- **Archive**: `A1-Engenharia-Site-Producao.tar.gz` contains complete production build
- **Documentation**: Installation instructions provided in `INSTALACAO.md`
- **Dependencies**: Production-optimized package.json with only essential runtime dependencies

## Component Design

The UI follows a design system approach:

- **Shadcn/ui**: Provides consistent, accessible components
- **CSS Variables**: Theme system with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Animation**: Intersection Observer for scroll-based animations
- **Icon System**: Font Awesome and Lucide icons for visual elements

## External Dependencies

### Core Technologies
- **Neon Database**: PostgreSQL database service integration configured
- **Radix UI**: Primitive components for accessibility and functionality
- **Drizzle**: Modern TypeScript ORM for database operations
- **TanStack Query**: Server state management and data fetching

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **TypeScript**: Type checking and development experience
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

### UI and Styling
- **Inter Font**: Primary typography via Google Fonts
- **Font Awesome**: Icon library for visual elements
- **Unsplash**: Stock photography for hero and service images
- **CSS Custom Properties**: Theme system implementation

### Form and Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation for forms and API
- **Hookform Resolvers**: Integration between React Hook Form and Zod

The architecture is designed for scalability with clear separation of concerns, type safety throughout the stack, and modern development practices for both frontend and backend components.