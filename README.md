# Task Viewer — MERN Stack Task Management App

A full-stack task management application built with **MongoDB**, **Express.js**, **React.js**, and **Node.js**. Users can register, log in, and manage personal tasks with CRUD operations, status toggling, search, filter, and pagination.

## Features

### Core
- User registration and login with JWT authentication
- Create, read, update, and delete tasks
- Mark tasks as **pending** or **completed**
- Protected API routes and private dashboard

### Bonus
- Search tasks by title or description
- Filter by status (pending / completed)
- Pagination (10 tasks per page)

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, React Router, Axios |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB with Mongoose               |
| Auth       | JWT, bcryptjs                       |

## Project Structure

```
Task Viewer/
├── backend/
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers
│   ├── middleware/     # Auth, validation, errors
│   ├── models/         # User & Task schemas
│   ├── routes/         # API routes
│   └── server.js       # Entry point
├── frontend/
│   └── src/
│       ├── components/ # Reusable UI components
│       ├── context/    # Auth context
│       ├── pages/      # Login, Register, Dashboard
│       └── services/   # API client
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) running locally, or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "Task Viewer"
```

### 2. Backend setup

```bash
cd backend
npm install
```

Copy the environment file and update values if needed:

```bash
# Windows
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskviewer
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## API Endpoints

### Authentication

| Method | Endpoint           | Access  | Description        |
|--------|--------------------|---------|--------------------|
| POST   | `/api/auth/register` | Public  | Register new user  |
| POST   | `/api/auth/login`    | Public  | Login user         |
| GET    | `/api/auth/me`       | Private | Get current user   |

### Tasks (all require JWT)

| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | `/api/tasks`              | List tasks (search, filter, pagination) |
| GET    | `/api/tasks/:id`          | Get single task          |
| POST   | `/api/tasks`              | Create task              |
| PUT    | `/api/tasks/:id`          | Update task              |
| DELETE | `/api/tasks/:id`          | Delete task              |
| PATCH  | `/api/tasks/:id/toggle`   | Toggle pending/completed |

**Query parameters for GET `/api/tasks`:**
- `page` — page number (default: 1)
- `limit` — items per page (default: 10, max: 50)
- `status` — `pending` or `completed`
- `search` — search in title and description

## Database Schemas

### User
- `name` — String, required
- `email` — String, required, unique
- `password` — String, required (hashed)

### Task
- `title` — String, required
- `description` — String, optional
- `status` — `pending` | `completed` (default: pending)
- `userId` — ObjectId, references User

## Screenshots

Add screenshots of Login, Register, and Dashboard pages here before submission.

## Demo Video

Record a short walkthrough showing registration, login, and task CRUD operations.

## Deployment (Bonus)

### Backend (e.g. Render / Railway)
1. Set environment variables (`MONGODB_URI`, `JWT_SECRET`, `PORT`)
2. Deploy the `backend` folder
3. Start command: `npm start`

### Frontend (e.g. Vercel / Netlify)
1. Build: `npm run build`
2. Set `VITE_API_URL` if not using a proxy, or configure API base URL in production

### MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Use the connection string in `MONGODB_URI`

## License

MIT
