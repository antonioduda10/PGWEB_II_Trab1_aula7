const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

class UsersController {
  async create(req, res) {
    try {
      const { name, email } = req.body;
      const user = await prisma.user.create({ data: { name, email } });
      return res.json(user);
    } catch (err) {
      return res.status(409).send();
    }
  }

  async show(_req, res) {
    try {
      const users = await prisma.user.findMany();
      return res.json(users);
    } catch (err) {
      return res.status(409).send();
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      await prisma.user.update({ where: { id }, data: { name, email } });
      return res.status(200).send();
    } catch (err) {
      return res.status(409).send();
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      await prisma.user.delete({ where: { id } });
      return res.status(200).send();
    } catch (err) {
      return res.status(409).send();
    }
  }
}

module.exports = UsersController;
