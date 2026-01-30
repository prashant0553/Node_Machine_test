const Product = require("../models/product.model");
const Category = require("../models/category.model");

/* List product with pagination */
exports.list = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      include: Category,
      limit,
      offset,
    });

    res.render("products/list", {
      products: rows,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
    });
  } catch (err) {
    console.error(err);
    res.send("Error fetching products");
  }
};

/* Add Form */
exports.addForm = async (req, res) => {
  const categories = await Category.findAll();
  res.render("products/add", { categories });
};

/* Create product */
exports.create = async (req, res) => {
  try {
    await Product.create({
      name: req.body.name,
      category_id: req.body.category_id,
    });
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.send("Error creating product");
  }
};

/*   Edit Form*/
exports.editForm = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    const categories = await Category.findAll();

    res.render("products/edit", { product, categories });
  } catch (err) {
    console.error(err);
    res.send("Error loading product");
  }
};

/* Update Product */
exports.update = async (req, res) => {
  try {
    await Product.update(
      {
        name: req.body.name,
        category_id: req.body.category_id,
      },
      { where: { id: req.params.id } },
    );
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.send("Error updating product");
  }
};

/* Delete Product */
exports.delete = async (req, res) => {
  try {
    await Product.destroy({ where: { id: req.params.id } });
    res.redirect("/products");
  } catch (err) {
    console.error(err);
    res.send("Error deleting product");
  }
};
