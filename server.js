const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { error } = require("node:console");
const userRoute = require("./route/user.route.js")
const productRoute = require ("./route/product.js");

const server = express();
const PORT = process.env.PORT;

server.use((express.json()));
server.use("/api/auth", userRoute)
server.use("/api/product", productRoute);
server.get("/", (req, res) => {
    res.send ("Hello Emma! Your root route is working.");
});
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
mongoose
.connect(process.env.MONGO_URL)
.then(() => console.log ("Successfully connected to PROMISE'S Database!"))
.catch ((error) => console.error('MongoDB connection error:', error))