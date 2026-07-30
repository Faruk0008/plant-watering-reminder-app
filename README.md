# 🌿 Plant Watering Reminder App

A full-stack MERN application to track your houseplants and remind you when to water them.

## Tech Stack

- **Frontend:** React 19 (Vite), plain CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose ODM)

## Project Structure

```
├── client/             # React (Vite) frontend
│   ├── src/
│   │   ├── api/        # API service layer
│   │   ├── components/ # React components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/             # Express backend
│   ├── controllers/    # Route handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routes
│   ├── server.js       # Entry point
│   ├── .env            # Environment variables
│   └── package.json
└── package.json        # Root (concurrently)
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) running locally on port 27017
  - Or update `MONGO_URI` in `server/.env` for MongoDB Atlas

## Getting Started

### 1. Install all dependencies

```bash
npm run install-all
```

This installs dependencies for the root, server, and client in one go.

### 2. Configure MongoDB

Edit `server/.env` if needed:

```env
MONGO_URI=mongodb://localhost:27017/plant-watering-app
PORT=5000
```

### 3. Start the app

```bash
npm run dev
```

This starts both the Express server (port 5000) and Vite dev server (port 5173) concurrently.

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api/plants

## API Endpoints

| Method | Route                    | Description               |
|--------|--------------------------|---------------------------|
| GET    | `/api/plants`            | List all plants + status  |
| POST   | `/api/plants`            | Add a new plant           |
| PUT    | `/api/plants/:id/water`  | Mark plant as watered     |
| PUT    | `/api/plants/:id`        | Edit plant details        |
| DELETE | `/api/plants/:id`        | Remove a plant            |
