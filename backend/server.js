require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000

app.get("/api/v1/healthcheck", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date(Date.now()).toString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
