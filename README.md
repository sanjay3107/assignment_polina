# Drug Info Application

A React application that displays drug information in a configurable table with company filtering.

## Features

- **Configurable Table**: Columns are fetched from the backend API
- **Company Filter**: Dropdown to filter drugs by company, or click a company name in the table
- **Locale Date Formatting**: Launch dates are formatted according to user's locale
- **Sorted Data**: Drugs are sorted by descending launch date

## Project Structure

```
assignment_polina/
├── backend/           # Express.js API server
│   ├── package.json
│   └── server.js
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── DrugTable.jsx
│   │   │   └── DrugTable.test.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── setupTests.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── drugData 2025[48].json   # Source drug data
├── task_v3[90].md           # Assignment requirements
└── README.md
```

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Installation & Running

### 1. Backend Setup

```bash
cd backend
npm install
npm start
```

The backend server will run on `http://localhost:4000`

### 2. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

### 3. Open the Application

Navigate to `http://localhost:3000` in your browser.

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/config` | Returns table column configuration |
| `GET /api/drugs` | Returns all drugs (sorted by launch date desc) |
| `GET /api/drugs?company=<name>` | Returns drugs filtered by company |
| `GET /api/companies` | Returns list of distinct company names |

## Running Tests

```bash
cd frontend
npm test
```

## Tech Stack

### Backend
- Express.js
- CORS middleware
- In-memory data store (loaded from JSON)

### Frontend
- React 18
- Vite
- Material UI
- Vitest + React Testing Library

## Table Display Format

| Id | Code | Name | Company | Launch Date |
|----|------|------|---------|-------------|
| 1 | 0006-0568 | vorinostat (ZOLINZA) | Merck Sharp & Dohme Corp. | 14/02/2004 |

- **Name** column combines `genericName` and `brandName` as `genericName (brandName)`
- **Launch Date** is formatted according to user's locale settings
