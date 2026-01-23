// ESS
const exprss = require("express");
// exprss ເປັນເຄື່ອງມືໃນການສ້າງເວັບເຊີບເວີ
const bodyParser = require("body-parser");
const app = exprss();

// parse requests of content-type: application/json
app.use(bodyParser.json());

// parse requests of content-type: application/x-www-from-urlencoded
app.use(bodyParser.urlencoded({ extended: true}));

// simple route
app.get("/", (req, res) => {
    res.json({ message: "welcome to bezkoder appliction."});
});

require("./app/routes/productRoute")(app);
require("./app/routes/user.route")(app);

// set port, listen for requests
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}.`);
});
app.get('/courses', (req, res) => {
  res.send('Welcome to the Users Page!');
});