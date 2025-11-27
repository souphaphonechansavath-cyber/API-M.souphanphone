const Product = require("../models/product.model");

// Get all
exports.findAll = (req, res) => {
  Product.getAll((err, data) => {
    if (err) {
      res.status(500).send({ message: "Error retrieving products" });
    } else {
      res.send(data);
    }
  });
};

// Create
exports.create = (req, res) => {

  if (!req.body.pro_name || !req.body.price || !req.body.cat_id) {
    res.status(400).send({
      message: "pro_name, price and cat_id are required!"
    });
    return;
  }

  const product = new Product({
    pro_name: req.body.pro_name,
    price: req.body.price,
    cat_id: req.body.cat_id
  });

  Product.create(product, (err, data) => {
    if (err) {
      res.status(500).send({
        message: "Some error occurred while creating the product."
      });
    } else {
      res.send(data);
    }
  });
};

// Update
exports.update = (req, res) => {

  if (!req.body.pro_name || !req.body.price || !req.body.cat_id) {
    res.status(400).send({
      message: "pro_name, price and cat_id are required!"
    });
    return;
  }

  const product = new Product({
    pro_name: req.body.pro_name,
    price: req.body.price,
    cat_id: req.body.cat_id
  });

  Product.updateById(req.params.id, product, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({
          message: `Product not found with id ${req.params.id}.`
        });
      } else {
        res.status(500).send({
          message: "Error updating product with id " + req.params.id
        });
      }
    } else res.send(data);
  });
};

// Delete
exports.delete = (req, res) => {
  Product.remove(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({
          message: `Product not found with id ${req.params.id}.`
        });
      } else {
        res.status(500).send({
          message: "Could not delete product with id " + req.params.id
        });
      }
    } else res.send({ message: "Product deleted successfully!" });
  });
};
