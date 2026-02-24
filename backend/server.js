require("dotenv").config();
const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chatRoutes");
require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", chatRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});