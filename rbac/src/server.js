import express from "express";

const app = express();
const port = 4500;

app
  .get("/", (req, res) => {
    res.send("Hello World");
  })
  .listen(port, () => {
    console.log(`server is listening on ${port}`);
  });
