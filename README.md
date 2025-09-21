# Logistics Simulation API Documentation

## Base URL

   http://localhost:5000/api

## Authentication

- JWT Bearer token required for all endpoints except `/auth/login` and `/auth/register`.
- Pass token in `Authorization: Bearer <token>` header.

## Endpoints

### Auth
- `POST /auth/register` — Register manager (for initial setup)
- `POST /auth/login` — Login, returns `{ token }`

### Drivers
- `GET /drivers` — List drivers
- `POST /drivers` — Create driver
- `PUT /drivers/:id` — Update driver
- `DELETE /drivers/:id` — Delete driver

### Routes
- `GET /routes` — List routes
- `POST /routes` — Create route
- `PUT /routes/:id` — Update route
- `DELETE /routes/:id` — Delete route

### Orders
- `GET /orders` — List orders
- `POST /orders` — Create order
- `PUT /orders/:id` — Update order
- `DELETE /orders/:id` — Delete order

### Simulation
- `POST /simulate` — Run simulation, returns KPIs
- `GET /simulate/history` — Get last 10 simulation results

## Environment Variables

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — Secret for JWT signing
- `PORT` — Server port (default 5000)

## Setup

1. Install dependencies: `npm install` in both root and backend
2. Set up `.env` in backend with `MONGO_URI` and `JWT_SECRET`
3. Start backend: `npm start` in backend
4. Start frontend: `npm run dev` in root

## Testing

- Run backend tests: `npm install --save-dev jest supertest` in backend, then `npx jest`.

---

For more details, see code comments and each route file.
# My React Vite App

This project is a frontend application built using React and Vite. It utilizes React Router for navigation and Chart.js for rendering charts.

## Project Structure

```
my-react-vite-app
├── src
│   ├── components
│   │   └── ChartComponent.tsx
│   ├── pages
│   │   ├── Home.tsx
│   │   └── About.tsx
│   ├── routes
│   │   └── index.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── types
│       └── index.ts
├── public
│   └── vite.svg
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

To get started with this project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd my-react-vite-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Features

- **Home Page:** Overview of the application and navigation to other pages.
- **About Page:** Information about the application, its purpose, and its creators.
- **Chart Component:** Utilizes Chart.js to render charts based on provided data.

## Technologies Used

- React
- Vite
- React Router
- Chart.js
- TypeScript

## License

This project is licensed under the MIT License.