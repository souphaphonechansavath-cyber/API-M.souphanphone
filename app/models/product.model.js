const sql = require("./db");
// Constructor ກຳນົດໂຄງສ້າງຂອງ Product
const Product = function (product) {
  this.pro_name = product.pro_name;
  this.price = product.price;
  this.cat_id = product.cat_id;
};
// Create ບັນທຶກຂໍ້ມູນໃໝ່ເຂົ້າ table
Product.create = (newProduct, result) => {
  sql.query("INSERT INTO products1 SET ?", newProduct, (error, response) => {
    if (error) {
      console.log("error: ", error);
      result(error, null);
      return;
    }
    result(null, { id: response.insertId, ...newProduct });
  });
};
// Get All ດຶງຂໍ້ມູນທັງໝົດ
Product.getAll = result => {
  sql.query("SELECT * FROM products1", (err, res) => {
    if (err) {
      console.log("error: ", err);
      result(err, null);
      return;
    }
    result(null, res);
  });
};
// Update by ID ແກ້ໄຂຂໍ້ມູນຕາມ ID
Product.updateById = (id, product, result) => {
  sql.query(
    "UPDATE products1 SET pro_name = ?, price = ?, cat_id = ? WHERE id = ?",
    [product.pro_name, product.price, product.cat_id, id],
    (err, res) => {
      if (err) {
        result(err, null);
        return;
      }
      if (res.affectedRows == 0) {
        result({ kind: "not_found" }, null);
        return;
      }
      result(null, { id: id, ...product });
    }
  );
};
// Delete ລຶບຂໍ້ມູນຕາມ ID
Product.remove = (id, result) => {
  sql.query("DELETE FROM products1 WHERE id = ?", id, (err, res) => {
    if (err) {
      result(err, null);
      return;
    }
    if (res.affectedRows == 0) {
      result({ kind: "not_found" }, null);
      return;
    }
    result(null, res);
  });
};
//ການສົ່ງອອກຂອງຂໍ້ມູນໂມເດວ
module.exports = Product;
