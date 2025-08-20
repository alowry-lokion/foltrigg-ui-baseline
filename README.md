# Foltrigg.ai - Legal Case Management UI

A modern, responsive UI for an AI-powered legal case management platform built with Next.js, TypeScript, and shadcn/ui.

## Features

- **Authentication Flow**: Dark-themed login with email/PIN verification
- **Dashboard**: Overview with metrics, recent cases, AI insights, and activity feeds
- **Case Management**: 
  - Comprehensive case list with filtering and search
  - Detailed case view with 8-tab interface:
    - Overview: Case details and document summary
    - Documents: File management with search and actions
    - Contacts: Contact management for case participants
    - AI Insights: AI-generated case insights
    - AI Chat: Interactive AI assistant
    - Case Law: Legal precedent management
    - AI Illustrations: Evidence visualization tools
    - News Updates: Related news and updates
- **Document Library**: Cross-case document management with filtering
- **Responsive Design**: Mobile-friendly with collapsible navigation

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Theme**: Professional slate theme
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Demo Login

- Enter any email address
- Use any 4-digit PIN to authenticate (e.g., 1234)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   └── (dashboard)/       # Main application pages
├── components/            # React components
│   ├── common/           # Reusable components
│   ├── layout/           # Layout components
│   └── ui/               # shadcn/ui components
└── lib/                  # Utilities and data
    ├── data/             # Mock data
    └── types/            # TypeScript type definitions
```

## Key Components

- **Sidebar Navigation**: Persistent left navigation with user info
- **Context Bar**: Breadcrumb navigation with action buttons
- **Data Tables**: Sortable, searchable tables with row actions
- **Search Components**: Consistent search interface across pages
- **Metric Cards**: Dashboard summary cards
- **Case Cards**: Visual case representations
- **Tab Navigation**: Multi-tab interfaces for case details

## Mock Data

The application includes comprehensive mock data for:
- Cases with various statuses (Active, Upcoming, Urgent, Closed)
- Documents across different types (Evidence, Witness Statements, etc.)
- Contacts and case participants
- AI insights and activity logs
- Case law and news updates

## Responsive Features

- Mobile-first design
- Collapsible sidebar navigation
- Responsive table layouts
- Touch-friendly interactions
- Adaptive grid layouts

## Build and Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Customization

The application uses shadcn/ui components which can be easily customized:
- Theme colors are defined in `src/app/globals.css`
- Component variants can be modified in individual component files
- Tailwind configuration supports easy color scheme changes

## License

This project is for demonstration purposes.
