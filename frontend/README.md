# FlavorNest Frontend

A frontend-only React + Vite recipe discovery application.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Features

- Home page with hero search, popular recipes, categories, benefits and CTA
- Recipe search by title, description and ingredients
- Category, diet and difficulty filters; sorting by time, name and rating
- Recipe details with ingredients and instructions
- Demo registration/login stored in LocalStorage
- Protected My Recipes, Add/Edit Recipe and Profile pages
- Favourite recipes persisted in LocalStorage
- Responsive mobile navigation and layouts

## Demo authentication

Register a demo account first. Credentials and session are stored in browser LocalStorage for demonstration only. This is not secure authentication and must be replaced by server-side authentication before production.

## Storage keys

- `flavornest_users`
- `flavornest_user`
- `flavornest_custom_recipes`
- `flavornest_favourites`

Recipe data lives in `src/data/recipes.js`. The context layer centralizes data operations so it can later be replaced with API calls.
