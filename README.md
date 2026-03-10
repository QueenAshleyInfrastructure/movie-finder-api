# SBA – Build a RESTful Server (Movie Finder API)

## Overview

This SBA implements a RESTful **Movie Finder API** using the OMDb (Open Movie Database) API. The Express server acts as an intermediary between a client and OMDb, handling search and movie-details requests, formatting responses, and managing configuration via environment variables.

## Project Structure

- `server.js` – Entry point. Loads environment variables with `dotenv`, creates the Express app, mounts the movie router at `/api`, and starts the server on port `3001`.
- `routes/movieRoutes.js` – Defines the routes related to movies using `express.Router()`:
  - `GET /api/search` – Search for movies by title.
  - `GET /api/movies/:id` – Get details for a specific movie by IMDb ID.
- `controllers/movieController.js` – Contains controller functions:
  - `searchMovies` – Validates the `title` query parameter, calls OMDb with `s` and `apikey`, and returns the search results.
  - `getMovieDetails` – Validates the `id` route parameter, calls OMDb with `i` and `apikey`, and returns the movie details.
  - Both functions use `axios`, `try...catch`, and return clear JSON error responses on failure.
- `.env` – Stores `OMDB_API_KEY` (not committed to source control).
- `.gitignore` – Ignores `node_modules/` and `.env` for security and cleanliness.
- `package.json` – Lists `express`, `axios`, and `dotenv` as dependencies and defines `"start": "node server.js"`.

## How to Run

1. Create a `.env` file (already present) and set your OMDb key:

   ```env
   OMDB_API_KEY=your_real_key_here
   ```

2. Install dependencies and start the server:

   ```bash
   cd "/Users/ashleyhenderson/Desktop/2025-RTT-74/mod-12/SBA"
   npm install
   npm start
   ```

3. Test endpoints:

   - Search endpoint:  
     `http://localhost:3001/api/search?title=batman`
   - Movie details endpoint:  
     `http://localhost:3001/api/movies/tt3896198`

   On success, responses contain JSON data from OMDb; on failure, the API responds with a clear JSON error message and an appropriate HTTP status code.

## Reflection / Design Notes

- **Why use routes and controllers?**  
  Separating routing (`routes/movieRoutes.js`) from controller logic (`controllers/movieController.js`) keeps the code modular and easier to test and extend. Routes are responsible for URL paths and HTTP verbs, while controllers focus on how to handle each request.

- **Why use `.env` and `dotenv` for the API key instead of hardcoding it?**  
  Keeping the OMDb API key in `.env` ensures it is not committed to source control and can be changed per environment (development, test, production) without code changes. `dotenv` loads the key at runtime so the server can read it through `process.env.OMDB_API_KEY`.

- **How does this API follow REST principles?**  
  It uses resource-based URLs (`/api/search`, `/api/movies/:id`), standard HTTP method `GET` to retrieve resources, stateless requests (all required information is in the URL and headers), and JSON as the standard representation. The server acts as a clean, predictable interface in front of the external OMDb service.

