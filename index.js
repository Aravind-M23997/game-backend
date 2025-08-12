// 1. Import json-server
const jsonServer = require("json-server");

// 2. Create server (Express instance)
const GameServer = jsonServer.create();

// 3. Middleware (handles defaults like logging, CORS, etc.)
const middleware = jsonServer.defaults();

// 4. Setup router to point to your game data file
// Make sure db.json exists in the root folder with your game library data
const router = jsonServer.router("db.json");

// 5. Use middleware and router
GameServer.use(middleware);
GameServer.use(router);

// 6. Set port number (use environment variable if available)
const PORT = process.env.PORT || 5000;

// 7. Start server
GameServer.listen(PORT, () => {
    console.log(`🎮 Game Library Server running successfully on port ${PORT}`);
});
