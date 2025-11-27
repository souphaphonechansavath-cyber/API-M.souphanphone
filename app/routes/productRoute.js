module.exports = pos_db => {

    // --- 1. Product Routes ---
    const products1 = require("../controllers/product.controller");

    pos_db.get("/products", products1.findAll);
    pos_db.post("/products", products1.create);
    pos_db.put("/products/:id", products1.update);
    pos_db.delete("/products/:id", products1.delete);

    // --- 2. Course Routes ---
    const course = require("../controllers/courseController");
    pos_db.get("/courses", course.findAll);
};
