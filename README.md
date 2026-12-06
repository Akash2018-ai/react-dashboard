# React Admin Dashboard

A responsive admin dashboard website built with React, Tailwind CSS and Chart.js. The visual design is inspired by the TailAdmin template; all pages and components were built from scratch in React.

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Dashboard desktop](screenshots/dashboard-desktop.png) | ![Dashboard mobile](screenshots/dashboard-mobile.png) |

## Features

- **10 pages:** Dashboard, eCommerce, Calendar, Profile, Forms, Tables, Settings, Chart, UI Elements and Authentication
- **Fully responsive:** works from 360 px phones to wide desktop monitors, with a slide-in sidebar drawer on small screens
- **Charts:** line, area, bar, stacked bar and doughnut charts using Chart.js
- **Data table:** search, status filter, sortable columns and pagination
- **Calendar:** month navigation, today highlight, and a selected-day event panel
- **Forms and settings:** validated contact form, tabbed settings page and accessible toggle switches
- **Reusable components:** shared `PageShell`, `Panel` and `StatCard` keep every page consistent

## Tech stack

- React
- React Router
- Tailwind CSS
- Chart.js with react-chartjs-2
- react-icons

## Project structure

```
src/
├── components/
│   ├── DashBoard.js     # main dashboard page
│   ├── Layout.js        # sidebar + dashboard wrapper
│   ├── PageShell.js     # shared layout for all other pages
│   └── SideBar.js       # responsive sidebar with mobile drawer
├── pages/
│   ├── ECommerce.js
│   ├── Calender.js
│   ├── Profile.js
│   ├── Forms.js
│   ├── Tables.js
│   ├── Settings.js
│   ├── Charts.js
│   ├── UIElements.js
│   └── Authentication.js
├── App.js               # routes
└── index.js
```

## Run locally

```bash
git clone https://github.com/Akash2018-ai/react-dashboard.git
cd react-dashboard
npm install
npm start
```

The app opens at http://localhost:3000.

To create a production build:

```bash
npm run build
```

## Notes

- All data is sample data defined in the page files. Replace it with API calls to connect real data.
- Authentication is a UI demo only and does not verify credentials.

## Possible improvements

- Connect pages to a real REST API
- Add real authentication and protected routes
- Add dark mode
- Add unit tests for the table and calendar logic
