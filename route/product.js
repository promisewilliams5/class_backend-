const express = require ("express");
const {createProduct} = require ("../controller/productcontroller.js");
const router = express.Router();

router.post("/", createProduct);
module.exports = router;