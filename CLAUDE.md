# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based domain trading competition platform that allows users to:
- Browse and join domain trading competitions
- Create custom competitions with configurable rules and prize structures
- Track portfolio performance and yields in real-time
- View analytics and leaderboards across the platform

The application simulates wallet connectivity and uses mock data for all trading activities and portfolio management.

## Development Commands

- **Start development server**: `npm run dev` (runs on port 3000)
- **Build for production**: `npm run build`
- **Lint code**: `npm run lint`
- **Preview production build**: `npm run preview`

## Architecture

### Tech Stack
- **Frontend**: React 18 with Vite
- **Routing**: React Router DOM v6
- **Styling**: Custom CSS with utility classes (no CSS framework)
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React

### Project Structure
```
src/
├── App.jsx              # Main app with routing and wallet state
├── main.jsx             # React entry point
├── index.css            # Global styles and component classes
├── components/
│   └── Navbar.jsx       # Navigation with wallet connection
└── pages/
    ├── Homepage.jsx         # Competition discovery and listing
    ├── CompetitionDetails.jsx  # Individual competition view with tabs
    ├── CompetitionCreation.jsx # Multi-step competition creation wizard
    ├── UserPortfolio.jsx    # User portfolio management
    ├── Dashboard.jsx        # Competition management dashboard
    └── Analytics.jsx        # Platform-wide analytics and metrics
```

### Key Components

#### Wallet State Management
- Global wallet state managed in `App.jsx` 
- `walletConnected` and `walletAddress` props passed to child components
- Mock wallet connection simulation (no real blockchain integration)

#### Routing Structure
- `/` - Homepage with competition listings
- `/competition/:id` - Competition details with leaderboard and activity
- `/create-competition` - 4-step competition creation wizard
- `/portfolio` - User portfolio (requires wallet connection)
- `/dashboard/:id` - Competition management (for creators)
- `/analytics` - Platform analytics dashboard

#### Data Flow
- All data is currently mocked/hardcoded in components
- No external API calls or data persistence
- State management is local to each component

### UI Patterns

#### Styling Convention
- Uses custom CSS classes defined in `index.css`
- Consistent color palette: primary (#2563eb), success (#059669), warning (#ffc107)
- Card-based layout with hover effects
- Status badges for competition states (live, upcoming, completed)
- Responsive grid layouts using CSS Grid

#### Component Patterns
- Functional components with hooks
- Props drilling for wallet state
- Inline styles for component-specific styling
- Lucide React icons throughout
- Consistent button styling with `.btn` classes

### Mock Data Structure
- Competitions include: id, name, status, prizePool, participants, dates, rules
- Leaderboard entries with: rank, trader, portfolio, yield, domains, lastActive
- Analytics data with time-series data for different metrics
- All monetary values are displayed as formatted USD strings

## Development Notes

- The project uses Vite for fast development and building
- ESLint is configured with React-specific rules
- No test framework is currently set up
- The codebase follows React functional component patterns with hooks
- All external dependencies are standard React ecosystem packages