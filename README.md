# Dungeon Crawler — Text Adventure API

A text-based dungeon adventure game powered by a Node.js + Express REST API. Explore rooms, fight monsters, collect items, and find the Dragon Treasure.

![Screenshot](screenshot.png)

## How to Play

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

### Commands

| Command | Description |
|---------|-------------|
| `look` | Examine your surroundings |
| `go <direction>` | Move (north, south, east, west) |
| `fight` | Attack the monster in the room |
| `pickup <item>` | Pick up an item |
| `use <item>` | Use an item from your inventory |
| `inventory` | Check your items |
| `stats` | View your character stats |
| `help` | Show all commands |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/games` | Create a new game session |
| `GET` | `/api/games/:id` | Get current game state |
| `POST` | `/api/games/:id/command` | Send a text command |
| `DELETE` | `/api/games/:id` | Delete a game session |

## Tech Stack

- **Node.js** — JavaScript runtime for the server
- **Express** — web framework for building REST APIs
- **Vanilla HTML/CSS/JS** — simple frontend client

## Project Structure

```
text-adventure-api/
├── server.js          ← Express server with API routes
├── data/
│   └── dungeon.js     ← Room, monster, and item definitions
├── game/
│   └── engine.js      ← Game logic (move, fight, pickup)
└── public/
    └── index.html     ← Browser-based frontend client
```

## What I Learned

- **Node.js** — running JavaScript outside the browser, on a server
- **Express** — creating a web server with routes and middleware
- **REST API design** — GET, POST, DELETE methods with proper status codes
- **Route parameters** (`:id`) — dynamic URL segments
- **Request/Response cycle** — `req.body`, `req.params`, `res.json()`, `res.status()`
- **Middleware** — `express.json()` for parsing, `express.static()` for serving files
- **Frontend ↔ Backend communication** — browser sends fetch requests, server sends JSON back
- **In-memory data storage** — storing game sessions in a JavaScript object (precursor to databases)
- **CommonJS modules** — `require()` / `module.exports` (vs ES Module `import`/`export`)

## Project 7 of 12

This is the seventh project in my [Vibe Coding Game Dev Course](https://github.com/data-massuia) — learning to code by building games with AI assistance.
