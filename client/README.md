# CrimeScope Frontend

A modern React + Tailwind CSS dashboard for crime reporting and heatmap visualization.

## Features

- **Dashboard**: Real-time crime statistics and analytics
- **Crime List**: Browse all crime reports with advanced filtering
- **Report Crime**: Submit new crime incidents
- **Crime Details**: View comprehensive crime information with evidence tracking
- **Dark Navy & Red Theme**: Professional police/crime aesthetic

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - API client

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure API URL in `.env` (default: http://localhost:5000/api)

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Navigation.jsx   # Top navigation bar
├── pages/               # Page components
│   ├── Dashboard.jsx    # Crime statistics dashboard
│   ├── CrimesList.jsx   # Crimes table with filters
│   ├── AddCrime.jsx     # Crime reporting form
│   └── CrimeDetail.jsx  # Single crime view
├── services/            # API integration
│   └── api.js           # Axios API calls
├── App.jsx              # Main app with routes
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## API Integration

The frontend connects to the CrimeScope backend API at `http://localhost:5000/api`

### Endpoints Used

- `GET /api/crimes` - Fetch all crimes
- `GET /api/crimes/:id` - Fetch crime by ID
- `POST /api/crimes` - Create new crime
- `PUT /api/crimes/:id/status` - Update crime status
- `PUT /api/crimes/:id/evidence` - Add evidence
- `GET /api/officers` - Fetch officers
- `GET /api/zones` - Fetch zones

## Pages

### Dashboard
- Total crimes count
- Open cases count
- High severity incidents
- Most dangerous zone
- Status and severity breakdowns
- Top crime types chart

### Crimes List
- Table of all crime reports
- Filter by zone, severity, status
- Quick access to crime details

### Add Crime
- Form to submit new incidents
- All required fields
- Location coordinates input
- Tag and officer assignment

### Crime Detail
- Full crime information
- Location details
- Timeline (reported/resolved)
- Evidence tracking
- Officer assignments
- Update status
- Add new evidence

## Color Theme

- **Navy**: `#1e3a5f` (primary)
- **Dark Navy**: `#0f1f33` (backgrounds)
- **Crime Red**: `#dc2626` (accents/alerts)
- **Dark Red**: `#991b1b` (hover states)

## License

ISC
