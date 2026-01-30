const Category = require("../models/category.model");

/* LIST CATEGORIES */
exports.list = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.render("categories/list", { categories });
  } catch (err) {
    console.error(err);
    res.send("Error fetching categories");
  }
};

/* SHOW ADD FORM */
exports.addForm = (req, res) => {
  res.render("categories/add");
};

/* CREATE CATEGORY */
exports.create = async (req, res) => {
  try {
    await Category.create({ name: req.body.name });
    res.redirect("/categories");
  } catch (err) {
    console.error(err);
    res.send("Error creating category");
  }
};

/* SHOW EDIT FORM ✅ FIXED */
exports.editForm = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);
    res.render("categories/edit", { category });
  } catch (err) {
    console.error(err);
    res.send("Error loading category");
  }
};

/* UPDATE CATEGORY */
exports.update = async (req, res) => {
  try {
    await Category.update(
      { name: req.body.name },
      { where: { id: req.params.id } },
    );
    res.redirect("/categories");
  } catch (err) {
    console.error(err);
    res.send("Error updating category");
  }
};

/* DELETE CATEGORY */
exports.delete = async (req, res) => {
  try {
    await Category.destroy({ where: { id: req.params.id } });
    res.redirect("/categories");
  } catch (err) {
    console.error(err);
    res.send("Error deleting category");
  }
};
