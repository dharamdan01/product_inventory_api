const express = require('express');
const {getData, getDataById, updateDataById, deleteDataById, createData} = require('../controllers/inventControllers');

const router = express.Router();
router.route('/products').get(getData).post(createData);

router
.route("/products/:id")
.get(getDataById)
.patch(updateDataById)
.delete(deleteDataById)


module.exports = router;





