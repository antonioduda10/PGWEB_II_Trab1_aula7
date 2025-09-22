const { Router } = require("express");
const UsersController = require("../controllers/UsersController"); // <— adicione
const usersRoutes = Router();
const usersController = new UsersController();

usersRoutes.post("/create", usersController.create);
usersRoutes.get("/show", usersController.show);
usersRoutes.put("/update/:id", usersController.update);
usersRoutes.delete("/delete/:id", usersController.delete);

module.exports = usersRoutes;
