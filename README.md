# Plant Watering Reminder App

A modern, full-stack MERN application for managing houseplant care schedules, tracking watering history, and receiving timely watering reminders through an intuitive SaaS-style dashboard interface.

---

## Features

- **Dashboard Metrics & Summary:** Overview of total, healthy, due today, and overdue plants at a glance.
- **Smart Status Calculation:** Automatically computes days since last watered, days until next watering, and care status (`Healthy`, `Due Today`, `Overdue`).
- **Watering History Timeline:** View detailed historical logs of past watering events per plant with relative timestamps.
- **Search, Filter & Sort:** Filter plants by status (`All`, `Overdue`, `Due Today`, `Healthy`), search by name or species, and sort by recently added, name, or overdue status.
- **Photo Upload Support:** Upload plant images with client-side validation and responsive preview thumbnails.
- **Light & Dark Themes:** Built-in theme switcher with dedicated CSS custom property design tokens for high-contrast dark and paper-white light modes.
- **Toast Notifications:** Inline feedback for user actions (adding, editing, watering, or deleting plants).
- **No-Emoji SaaS Design System:** Professional UI built with clean line icons from `lucide-react`, custom progress indicators, and responsive layouts.

---

## Tech Stack

### Frontend
- **Framework:** React 19 (built with Vite)
- **Icons:** Lucide React (`lucide-react`)
- **Styling:** Custom CSS with CSS variables, modern typography (Inter), and responsive design grid

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Environment Management:** dotenv

---

## Project Structure

```text
Plant watering reminder app/
├── client/                     # React (Vite) Frontend
│   ├── src/
│   │   ├── api/                # API service layer (fetch calls)
│   │   ├── components/         # Component UI architecture
│   │   │   ├── DarkModeToggle.jsx
│   │   │   ├── PlantCard.jsx
│   │   │   ├── PlantDashboard.jsx
│   │   │   ├── PlantForm.jsx
│   │   │   ├── SearchFilterBar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── WateringHistory.jsx
│   │   │   └── WateringProgressRing.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css          # Design system & theme tokens
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                     # Express Backend
│   ├── controllers/            # Controller logic & watering calculation algorithms
│   │   ├── plantController.js
│   │   └── wateringHistoryController.js
│   ├── models/                 # Mongoose schemas (Plant & WateringHistory)
│   │   ├── Plant.js
│   │   └── WateringHistory.js
│   ├── routes/                 # REST API Express endpoints
│   │   └── plantRoutes.js
│   ├── server.js               # Express server entry point & MongoDB connection
│   ├── .env                    # Environment configuration
│   └── package.json
└── package.json                # Monorepo root script runner (Concurrently)
```

---

## REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/plants` | Retrieve all plants with computed watering status and progress |
| **POST** | `/api/plants` | Create a new plant entry |
| **GET** | `/api/plants/:id/history` | Retrieve full watering log timeline for a specific plant |
| **PUT** | `/api/plants/:id/water` | Record a watering event for a plant (updates `lastWatered`) |
| **PUT** | `/api/plants/:id` | Update plant details (name, species, frequency, photo) |
| **DELETE** | `/api/plants/:id` | Remove a plant and its associated watering history |

---

## Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v9 or higher)
- [MongoDB](https://www.mongodb.com/) running locally on port 27017 or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection URI

---

## Quick Start & Setup

### 1. Clone & Install Dependencies

Clone the repository and install dependencies for root, client, and server in a single command:

```bash
git clone https://github.com/Faruk0008/plant-watering-reminder-app.git
cd "plant-watering-reminder-app"
npm run install-all
```

### 2. Configure Environment Variables

Verify or update the configuration file in `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/plant-watering-app
```

### 3. Run Development Servers

Start both the backend server and frontend Vite development server concurrently:

```bash
npm run dev
```

- **Frontend Application:** `http://localhost:5173`
- **Backend API Base:** `http://localhost:5000/api/plants`

---

## Core Calculations & Business Logic

- **Days Since Watered:** Difference in days between current timestamp and `lastWatered` date.
- **Days Until Next Watering:** `wateringFrequencyDays - daysSinceWatered`.
- **Status Assignment:**
  - `overdue`: when `daysUntilNextWatering < 0`
  - `due today`: when `daysUntilNextWatering === 0`
  - `ok` / `Healthy`: when `daysUntilNextWatering > 0`
- **Care Progress Percentage:** Calculated as `(daysSinceWatered / wateringFrequencyDays) * 100` and visualized via SVG circular progress rings.

---

## License

This project is open source and available under the [MIT License](LICENSE).
