import express from "express";
import { config } from "dotenv";
config();

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Welcome to the Day & Done API.");
});

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
