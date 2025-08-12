# NebulaMKOS - Web-based Desktop Environment

## Overview

NebulaMKOS is a modern web-based desktop operating system that provides a complete desktop environment experience in the browser. Built with a cosmic theme featuring mountains, stars, and celestial elements, it offers a full-featured desktop interface with window management, built-in applications, games, and productivity tools. The system uses a monorepo structure with a TypeScript-based full-stack architecture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: React hooks with custom desktop management hooks for window state
- **Navigation**: Wouter for client-side routing with spatial navigation support for accessibility
- **Query Management**: TanStack Query for server state management and caching

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful endpoints with WebSocket support for real-time features
- **Development Setup**: Hot module replacement via Vite integration for seamless development
- **File Structure**: Shared schema and types between client and server for type safety

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple

### Authentication and Authorization
- **Session-based Authentication**: Traditional session management with secure cookies
- **User Management**: Basic user creation and authentication with username/password
- **Settings Storage**: Per-user settings and preferences stored in database

### Desktop Environment Features
- **Window Management**: Multi-window interface with dragging, resizing, minimizing, and maximizing
- **Application Grid**: Launchable applications with app icons and organization
- **Virtual Keyboard**: On-screen keyboard for touch devices and accessibility
- **Spatial Navigation**: Arrow key navigation support for applications and UI elements
- **Theme System**: Cosmic-themed interface with customizable scaling and visual effects

### Built-in Applications
- **Productivity Suite**: Calendar, Calculator, Text Editor with file management, Translator
- **Communication**: Real-time chat system with WebSocket implementation
- **Games**: Snake, Tetris, and Puzzle games with canvas-based rendering
- **System Tools**: Settings app, About page, Shop for additional content
- **File Management**: User file upload, storage, and management system

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for frontend state management
- **Development Tools**: Vite for bundling, TypeScript for type safety, ESBuild for production builds
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessible components

### Database and ORM
- **Database Driver**: @neondatabase/serverless for PostgreSQL connection with serverless support
- **ORM**: Drizzle ORM with Drizzle Kit for schema management and type-safe queries
- **Validation**: Zod for runtime type checking and schema validation

### Styling and Design
- **CSS Framework**: Tailwind CSS with PostCSS for utility-first styling
- **Component Styling**: Class Variance Authority for component variant management
- **Font System**: Google Fonts integration (Inter, JetBrains Mono) for typography

### Real-time Communication
- **WebSockets**: ws library for WebSocket server implementation enabling real-time chat
- **Session Storage**: connect-pg-simple for PostgreSQL-based session management

### Development and Build Tools
- **Replit Integration**: @replit/vite-plugin-runtime-error-modal and cartographer for Replit-specific features
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Asset Management**: Vite-based asset handling with path resolution

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **UI Utilities**: clsx and tailwind-merge for conditional class management
- **Form Handling**: React Hook Form with Hookform resolvers for form validation
- **Icons**: Lucide React for consistent iconography throughout the application

The architecture emphasizes type safety, real-time capabilities, and a modular component-based design that supports the desktop metaphor with modern web technologies.