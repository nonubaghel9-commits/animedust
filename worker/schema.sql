CREATE TABLE IF NOT EXISTS watchlist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  anime_id TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  poster TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Future account-based tables should reference an authenticated user ID.
-- Do not expose admin endpoints until authentication and authorization exist.