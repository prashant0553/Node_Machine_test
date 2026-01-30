const express = require("express");
const bodyParser = require("body-parser");
require("./config/db.js");

const app = express();

app.use(express.urlencoded({ extended: true })); // ✅ REQUIRED
app.use(express.json()); // ✅ REQUIRED

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
  res.redirect("/categories");
});

app.use("/categories", require("./routes/category.routes"));
app.use("/products", require("./routes/product.routes"));

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
