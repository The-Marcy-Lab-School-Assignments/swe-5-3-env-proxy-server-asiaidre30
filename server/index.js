//////////////////////////
// Imports
//////////////////////////
const path = require("path");
const express = require("express");
require("dotenv").config();

// Import fetch for Node
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

//////////////////////////
// Constants
//////////////////////////
const port = 8081;
const pathToFrontend = path.join(__dirname, "../frontend");
const app = express();

//////////////////////////
// Middleware/Controllers
//////////////////////////
app.use(express.static(pathToFrontend));

app.get("/api/gifs", async (req, res) => {
  const search = req.query.search;

  let url;
  if (search) {
    url = `https://api.giphy.com/v1/gifs/search?api_key=${process.env.GIPHY_API_KEY}&q=${search}&limit=10&offset=0&rating=g&lang=en`;
  } else {
    url = `https://api.giphy.com/v1/gifs/trending?api_key=${process.env.GIPHY_API_KEY}&limit=10&rating=g`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(503).json({ error: error.message });
  }
});

//////////////////////////
// Listener
//////////////////////////
app.listen(port, () => console.log(`listening at http://localhost:${port}`));
