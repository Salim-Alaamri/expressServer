import express from "express";
import { MainApp } from "./app.js";
import { about } from "./about.js";
// import dotenv from "dotenv";
// dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 4000;

app.get("/", (req, res) => {
  console.log(req.rawHeaders);
  res.send(MainApp());
});

app.get("/about", (req, res) => {
  res.send(about());
  
});
app.post("/register", (req, res) => {
  //Do something with the data
  res.sendStatus(201);
});

app.put("/user/angela", (req, res) => {
  res.sendStatus(200);
});

app.patch("/user/angela", (req, res) => {
  res.sendStatus(200);
});

app.delete("/user/angela", (req, res) => {
  //Deleting
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
