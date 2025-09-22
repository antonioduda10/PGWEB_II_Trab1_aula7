const express = require("express"); // <— esta linha faltou
const routes = require("./routes");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(routes);

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Server is running on Port ${PORT}`));
