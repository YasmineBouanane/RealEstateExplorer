const express = require("express");
//const { PrismaClient } = require("@prisma/client");  // this did not work
const { PrismaClient } = require('./generated/prisma');
const app = express();

app.use(express.json());

const prisma = new PrismaClient();

// CREATE USER
app.post("/users", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await prisma.users.create({
      data: { name, email, password, role },
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
