const Product = require ("../models/courseModel"); //ດຶງ model ທີ່ຊື່ courseModel.js ມາໃຊ້ 
exports.findAll = (req, res) => { //ແມ່ນການ ສ້າງ function ແລ້ວ ສົ່ງອອກ (export) ໃຫ້ໄຟລ໌ອື່ນເຊັ່ນ route
    //req = request ຂໍ້ມູນທີ່ລູກຄ້າສົ່ງມາ
    //res = response ສົ່ງກັບໄປໃຫ້ລູກຄ້າ
    Product.getAll ((err, data) =>{ //Product.getAll → ເອີ້ນ function ທີ່ຢູ່ໃນ courseModel.js
        if (err)
            res.status(500).send ({
        message:err.message || "Error fetch products" //ແມ່ນຢູ່ໃນ Controller ເວລາດຶງຂໍ້ມູນຈາກ Database ແລ້ວເກີດຂໍ້ຜິດພາດ (error)ໃຊ້ເພື່ອສົ່ງຂໍ້ຄວາມ error ກັບໄປໃຫ້ client (Postman, Frontend)
       }); //ແມ່ນການປິດຄໍາສັ່ງຂອງ function ແລະຈົບປະໂຫຍກ.
       else res.send(data); //ຄືການສົ່ງຂໍ້ມູນກັບໃຫ້ client ເມື່ອບໍ່ມີ error
    });
};