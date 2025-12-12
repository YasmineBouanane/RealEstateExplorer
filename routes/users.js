const express = require("express");
const router = express.Router();

//const { PrismaClient } = require("@prisma/client");  // this did not work
const { PrismaClient } = require('../generated/prisma');

const prisma = new PrismaClient();

// CREATE USER
router.post("/", async (req, res) => {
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

// GET ALL USERS
router.get("/", async (req, res) => {
  try {
    const users = await prisma.users.findMany();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

    const user = await prisma.users.findUnique({ where: { ID: id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ------------
// Delete user
// ------------
// DELETE USER
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

    const existing = await prisma.users.findUnique({ where: { ID: id } });
    if (!existing) return res.status(404).json({ error: 'User not found' });

    const deleted = await prisma.users.delete({ where: { ID: id } });
    res.json({ message: 'User deleted', user: deleted });
  } catch (err) {
    console.error('Error deleting user:', err);
    // Return the error message so the client can see the Prisma error code/details
    res.status(500).json({ error: err.message });
  }
});

// ------------
// Update user
// ------------
router.put('/:id', async(req, res) => {
  const updatedUserId = req.params.id;
  const updatedName = req.body.name;

  const updatedUser = await prisma.users.update({
    where: {
      ID: parseInt(updatedUserId)
    },
    data: {
      name: updatedName
    }
  })

  res.json(updatedUser);
})

module.exports = router;



