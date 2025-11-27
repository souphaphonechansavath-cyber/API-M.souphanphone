// models/courseModel.js

// ຂໍ້ມູນສາຂາວິຊາຕາມທີ່ກຳນົດໄວ້ໃນໂຈດ (Simulated Database)
// const courseData = [
//     { course_id: "ENG001", course_name: "English" },
//     { course_id: "PROG002", course_name: "Program Development" },
//     { course_id: "WEB003", course_name: "Web Development" },
//     { course_id: "BIZ004", course_name: "Business Administration" },
//     { course_id: "FIN005", course_name: "Finance-Accounting" }
// ];
/**
 * ຟັງຊັນສຳລັບດຶງຂໍ້ມູນສາຂາວິຊາທັງໝົດ.
 * ໃນໂປຣເຈັກຈິງ: ຟັງຊັນນີ້ຈະຕິດຕໍ່ກັບຖານຂໍ້ມູນ (Database).
 */
const getAllCourses = () => {
    // ສົ່ງຂໍ້ມູນສາຂາວິຊາຄືນ
    return courseData;
};

// ສົ່ງອອກຟັງຊັນເພື່ອໃຫ້ Controller ສາມາດເອີ້ນໃຊ້ໄດ້
module.exports = {
    getAllCourses
};
// const sql = require("./db");

// //constructor
const course = function (course) {
    this.pro_name = course.pro_name;
    this.price = course.price;
    this.cat_id = course.cat_id;
};

//fetch all date
course.getAll = result => {
    sql.query("SELECT * FROM product", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }

        console.log("course: ", res);
        result(null, res)
    })
    };

    module.exports = course;