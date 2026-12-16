import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import favouriteRoutes from "./routes/favouriteRoutes.js";
import Recipe from "./models/Recipe.js";
import { sampleRecipes } from "./data/sampleRecipes.js";

dotenv.config();
const app = express();
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  }
}));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => res.status(200).json({ success: true, message: "Welcome to FlavorNest API!" }));
app.get("/api/health", (_req, res) => res.status(200).json({ success: true, status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/favourites", favouriteRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }
  if (error.message === "Not allowed by CORS") {
    return res.status(403).json({ success: false, message: error.message });
  }
  console.error("Unhandled API error:", error);
  res.status(500).json({ success: false, message: "Internal server error." });
});

async function seedRecipes() {
  // Upsert by title so new sample recipes are added on later starts without
  // deleting user-created recipes or duplicating the existing seed records.
  const operations = sampleRecipes.map(({ id, ...recipe }) => ({
    updateOne: {
      filter: { title: recipe.title, isSeed: true },
      update: { $setOnInsert: { ...recipe, isSeed: true, owner: null } },
      upsert: true
    }
  }));
  const result = await Recipe.bulkWrite(operations, { ordered: false });
  const added = result.upsertedCount || 0;
  console.log(`Recipe seed check complete: ${sampleRecipes.length} available, ${added} added.`);
}

const PORT = process.env.PORT || 5000;
async function startServer() {
  try {
    if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) throw new Error("MONGODB_URI and JWT_SECRET must be configured in backend/.env");
    await connectDB();
    await seedRecipes();
    app.listen(PORT, () => console.log(`FlavorNest API running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}
startServer();
