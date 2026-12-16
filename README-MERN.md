# FlavorNest – MERN setup

This project contains a React/Vite frontend and an Express/Mongoose backend. Do not put database credentials or JWT secrets in frontend files.

## 1. Configure the backend

1. Open a terminal in `backend`.
2. Copy `.env.example` to `.env`.
3. Fill in your MongoDB Atlas connection string and a new, long random JWT secret.
4. Install and start the backend:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`. The first successful startup inserts the 12 sample recipes if the sample collection is empty.

Required `backend/.env` values:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

## 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL, normally `http://localhost:5173`.

The frontend uses `VITE_API_URL` if supplied; otherwise it calls `http://localhost:5000/api`.

## 3. API endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Log in and receive JWT |
| GET | `/api/auth/profile` | Yes | Get current profile |
| PUT | `/api/auth/profile` | Yes | Update display name |
| GET | `/api/recipes` | No | List/search/filter/sort recipes |
| GET | `/api/recipes/mine` | Yes | List current user's recipes |
| GET | `/api/recipes/:id` | No | Get recipe details |
| POST | `/api/recipes` | Yes | Create recipe |
| PUT | `/api/recipes/:id` | Yes, owner | Update recipe |
| DELETE | `/api/recipes/:id` | Yes, owner | Delete recipe |
| GET | `/api/favourites` | Yes | Get current user's favourites |
| PUT | `/api/favourites/:recipeId` | Yes | Add a favourite |
| DELETE | `/api/favourites/:recipeId` | Yes | Remove a favourite |

For protected endpoints send `Authorization: Bearer <token>`.

## 4. Important notes

- Sample recipes are seeded into MongoDB once. They are public and cannot be edited/deleted by normal users.
- Users can edit/delete only recipes they created.
- Favourites are stored against the signed-in MongoDB user, not just in browser storage.
- Recipe image values are image URLs. This version does not upload image files; file uploads need a storage service such as Cloudinary or S3.
- Keep `.env` private and ensure it remains ignored by Git.
