import express from "express";
import dotenv from "dotenv";
import router from "./routes.js";

const app = express();
const port = 4500;

dotenv.config();

app.use("/api", router);
app
  .get("/", (req, res) => {
    res.send("Hello World");
  })
  .listen(port, () => {
    console.log(`server is listening on ${port}`);
  });
