const sql = require("./db");

const User = function (user) {
    this.email = user.email;
    this.password = user.password;
};

/* ===== CREATE USER ===== */
User.create = (newUser, result) => {
    const query = "INSERT INTO users SET ?";

    sql.query(query, newUser, (error, res) => {
        if (error) {
            console.error("SQL error:", error);
            result(error, null);
            return;
        }

        result(null, { id: res.insertId, ...newUser });
    });
};

/* ===== LOGIN ===== */
User.loginByEmailAndPassword = (email, password, result) => {
    const query =
        "SELECT id, email, password FROM users WHERE email = ? AND password = ?";

    sql.query(query, [email, password], (error, res) => {
        if (error) {
            result(error, null);
            return;
        }

        if (res.length) {
            result(null, res[0]);
            return;
        }

        result({ kind: "not_found" }, null);
    });
};

module.exports = User;
