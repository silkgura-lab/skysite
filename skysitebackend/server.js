const express = require("express");
const roomRoutes = require("./routes/roomRoutes");

const app = express();

app.use(express.json());

app.use("/rooms", roomRoutes);

app.get("/", (req, res) => {
  res.send("Skysite Backend Running...");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});