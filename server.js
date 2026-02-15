// ============================================
// EXPRESS SERVER — The backend of our game
// ============================================

const express = require("express");
const path = require("path");
const { createGame, processCommand } = require("./game/engine");

// Create the Express application
const app = express();
const PORT = 3000;

// MIDDLEWARE — functions that run on every request
// express.json() parses JSON request bodies so we can read req.body
app.use(express.json());

// Serve static files (our HTML frontend) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// ============================================
// IN-MEMORY GAME STORAGE
// ============================================

// Store active game sessions — in a real app, this would be a database
const games = {};

// ============================================
// API ROUTES
// ============================================

// POST /api/games — Create a new game session
// POST = "create something new" in REST convention
app.post("/api/games", (req, res) => {
  // Generate a simple unique ID
  const gameId = "game_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);

  // Create a new game and store it
  games[gameId] = createGame();

  // Send back the game ID and initial state
  // res.json() sends a JSON response — this is what APIs do
  res.json({
    gameId,
    message: "New game created!",
    ...getGameState(gameId),
  });
});

// GET /api/games/:id — Get current game state
// :id is a ROUTE PARAMETER — it captures whatever is in the URL
// e.g., GET /api/games/game_123 → req.params.id = "game_123"
app.get("/api/games/:id", (req, res) => {
  const { id } = req.params;

  if (!games[id]) {
    // 404 = "Not Found" — standard HTTP status code
    return res.status(404).json({ error: "Game not found" });
  }

  res.json(getGameState(id));
});

// POST /api/games/:id/command — Send a command to the game
app.post("/api/games/:id/command", (req, res) => {
  const { id } = req.params;
  const { command } = req.body; // Read command from the JSON request body

  if (!games[id]) {
    return res.status(404).json({ error: "Game not found" });
  }

  if (!command) {
    // 400 = "Bad Request" — client sent invalid data
    return res.status(400).json({ error: "Command is required" });
  }

  // Process the command through the game engine
  const messages = processCommand(games[id], command);

  res.json({
    messages,
    ...getGameState(id),
  });
});

// DELETE /api/games/:id — Delete a game session
app.delete("/api/games/:id", (req, res) => {
  const { id } = req.params;

  if (!games[id]) {
    return res.status(404).json({ error: "Game not found" });
  }

  delete games[id];
  res.json({ message: "Game deleted" });
});

// ============================================
// HELPER
// ============================================

function getGameState(gameId) {
  const game = games[gameId];
  return {
    player: game.player,
    currentRoom: game.rooms[game.currentRoom].name,
    gameOver: game.gameOver,
    won: game.won,
  };
}

// ============================================
// START THE SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`🏰 Text Adventure API running at http://localhost:${PORT}`);
  console.log(`📖 API endpoints:`);
  console.log(`   POST   /api/games              — Start new game`);
  console.log(`   GET    /api/games/:id           — Get game state`);
  console.log(`   POST   /api/games/:id/command   — Send command`);
  console.log(`   DELETE /api/games/:id           — Delete game`);
});
