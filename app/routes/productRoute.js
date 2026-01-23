const auth = require('./authen.route');
module.exports = app => {
    const products1 = require("../controllers/product.controller");

    app.get("/products", auth, products1.findAll); 
    app.post("/products", auth, products1.create);
    app.put("/products/:id", auth, products1.update); 
    app.delete("/products/:id", auth, products1.delete); 
    
};
