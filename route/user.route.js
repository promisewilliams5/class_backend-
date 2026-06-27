const express = require("express");
const router = express.Router();

const { getAllUsers, register, login, getUserById, updateUser, deleteUser,} = require("../controller/user.controller.js"); 

router.get("/all", getAllUsers); 
router.post("/login", login); 
router.post("/register", register); 
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);


module.exports = router;
