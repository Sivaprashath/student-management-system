# Student Success Hub – Backend (MongoDB + Express)

REST API for the Student Performance Dashboard. Stores students in MongoDB.

## Prerequisites

- **Node.js** 18+
- **MongoDB** – either:
  - Local: [Install MongoDB Community](https://www.mongodb.com/docs/manual/installation/) and run it, or
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier). Create a cluster and get a connection string.

## Setup

1. **Install dependencies**

   ```bash
   cd server
   npm install
   ```

2. **Configure environment**

   Copy the example env and set your MongoDB URL:

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   - **Local MongoDB:** `MONGODB_URI=mongodb://localhost:27017/student-success-hub`
   - **MongoDB Atlas:** `MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/student-success-hub?retryWrites=true&w=majority`

3. **Run the server**

   ```bash
   npm run dev
   ```

   API base URL: `http://localhost:5001` (port 5001 avoids conflict with macOS AirPlay on 5000)

## API

| Method | Path             | Description        |
|--------|------------------|--------------------|
| GET    | `/api/students`  | List all students  |
| POST   | `/api/students`  | Add a student      |
| GET    | `/api/health`    | Health check      |

## Frontend connection

In the **project root** (frontend), create a `.env` file:

```env
VITE_API_URL=http://localhost:5001
```

Then run the frontend (`npm run dev`). It will load and save students via this backend.

## Running both

- Terminal 1: `cd server && npm run dev`
- Terminal 2: From project root, `npm run dev` (frontend on port 8080). Ensure frontend `.env` has `VITE_API_URL=http://localhost:5001`.
