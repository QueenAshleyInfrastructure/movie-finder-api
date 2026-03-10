const axios = require('axios');

const OMDB_BASE_URL = 'http://www.omdbapi.com/';

async function searchMovies(req, res) {
  const title = req.query.title;

  if (!title) {
    return res.status(400).json({ error: 'Title query parameter is required' });
  }

  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Server configuration error: missing OMDB API key' });
  }

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        s: title,
        apikey: apiKey,
      },
      headers: {
        'User-Agent': 'movie-finder-api',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error searching movies:', error.message || error);
    res.status(500).json({ error: 'Could not fetch movie search results' });
  }
}

async function getMovieDetails(req, res) {
  const movieId = req.params.id;

  if (!movieId) {
    return res.status(400).json({ error: 'Movie ID is required' });
  }

  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Server configuration error: missing OMDB API key' });
  }

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        i: movieId,
        apikey: apiKey,
      },
      headers: {
        'User-Agent': 'movie-finder-api',
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error getting movie details:', error.message || error);
    res.status(500).json({ error: 'Could not fetch movie details' });
  }
}

module.exports = {
  searchMovies,
  getMovieDetails,
};

