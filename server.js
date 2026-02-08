const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.json());

// Serve static files (index.html, script.js)
app.use(express.static(__dirname));

// Dynamic import of node-fetch
const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));

// Replace with your Gemini API Key
const GEMINI_API_KEY = "AIzaSyCZX4_0p8UZrJ-PI64HetHJL2XrLkxf8Vo";

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ reply: "Error: " + error.message });
  }
});

// Serve index.html on root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => console.log("TalkMe Bot running at http://localhost:3000"));
