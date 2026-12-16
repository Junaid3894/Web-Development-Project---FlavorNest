# FlavorNest – MERN Food Recipe App

FlavorNest is a full-stack recipe discovery and sharing application built with React, Vite, Express, Node.js and MongoDB.

## Features

- Browse 40 sample recipes across Breakfast, Lunch, Dinner, Desserts, Snacks, Vegetarian, Non-Vegetarian and Beverages.
- Search recipes and filter by category, diet and difficulty.
- Sort recipes by featured status, cooking time, name and rating.
- View recipe ingredients, preparation time, servings and step-by-step instructions.
- Register and log in with hashed passwords and JWT authentication.
- Create, edit and delete your own recipes.
- Save and remove favourite recipes.
- Update your profile name.
- Responsive React interface.

## Requirements

- Node.js 18 or newer (Node.js 20 LTS recommended)
- npm
- MongoDB Atlas account or a local MongoDB server

## 1. Configure the backend

Open a terminal in the project root:

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and fill in your own values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER/flavornest?retryWrites=true&w=majority
JWT_SECRET=PASTE_A_LONG_RANDOM_SECRET_HERE
CLIENT_URL=http://localhost:5173
```

Never commit or share `backend/.env`. Keep it private; `.gitignore` already excludes it.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. The root health endpoint is `http://localhost:5000/`. On startup, the server inserts any missing sample recipes without deleting user-created recipes or duplicating existing seed recipes.

## 2. Configure the frontend

Open a second terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

The frontend uses `http://localhost:5000/api` by default. To use another API URL, create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
```

Restart Vite after changing environment variables.

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/` | Public | API health check |
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/profile` | JWT | Get current profile |
| PUT | `/api/auth/profile` | JWT | Update profile name |
| GET | `/api/recipes` | Public | List/search/filter recipes |
| GET | `/api/recipes/:id` | Public | Get one recipe |
| GET | `/api/recipes/mine` | JWT | List current user's recipes |
| POST | `/api/recipes` | JWT | Create a recipe |
| PUT | `/api/recipes/:id` | JWT + owner | Update own recipe |
| DELETE | `/api/recipes/:id` | JWT + owner | Delete own recipe |
| GET | `/api/favourites` | JWT | List favourites |
| PUT | `/api/favourites/:recipeId` | JWT | Add favourite |
| DELETE | `/api/favourites/:recipeId` | JWT | Remove favourite |

Recipe list query parameters: `q`, `category`, `diet`, `difficulty`, `sort`, and `mine=true` (the last requires authentication). Sort values: `popular`, `time`, `name`, `rating`, `newest`.

## Quick verification

1. Start MongoDB-backed API and confirm `http://localhost:5000/` returns JSON with `success: true`.
2. Open the frontend and confirm recipes load.
3. Register a new account, log out, and log in again.
4. Save a recipe as a favourite and verify it appears on the Favourites page.
5. Create a recipe, edit it, and delete it from My Recipes.
6. Test category, diet, difficulty and search filters.

## Deployment notes

Deploy the frontend and backend separately. Set the backend `CLIENT_URL` to the deployed frontend origin, configure `MONGODB_URI` and a strong `JWT_SECRET` in the backend hosting provider's environment settings, and set frontend `VITE_API_URL` to the deployed backend API URL ending in `/api`. Do not put database credentials or JWT secrets in frontend environment variables.
