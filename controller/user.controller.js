const User = require("../models/user.Model.js"); 
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register function
exports.register = async (req, res) => {
  try {
    const { email, username, address, phoneNumber, age, gender, country, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: "Email already exists" 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    await User.create({ 
      email, 
      username, 
      address, 
      phoneNumber, 
      age, 
      gender, 
      country, 
      password 
    });

    res.status(201).json({ 
      success: true, 
      message: "Registration successful" 
      });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login function
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Select password explicitly if your schema hides it by default
    const user = await User.findOne({ email }); 
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email }, 
      process.env.JWT, 
      { expiresIn: "1h" }
    );

    // Remove password from the user object before sending response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: userResponse,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Users function
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
exports.getUserById = async (req, res) => {
  try{
    let user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return;
      res.status(404).json({
        success: false,
        message:"user not found",

      });
    }
    res.status (200).json({
      success:"true",
      message: "user retrieved successfully",
      user,
    });
  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateUser = async (req, res) => {
  try{
    const{ password, ...otherData} = req.body;
    let updateData = { ...otherData};
    if (password) {
      const hashedPassword = await bcrypt.hashedPassword(password, 10);
      updateData.password = hashedPassword;
    }
    const user = await User.findByIdAndUpdate ( req.params.id, updateData,{
      new: true,
      runValidators: true,

    }).select("-password");
    if (!user){
      return;
      res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    res.status(200).json({
      success:true,
      message: "user updated successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports. deleteUser = async (req, res) => {
  try{
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    if (!deleteUser) {
      return;
      res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    res.status(200).json ({
      success: "true",
      message: "user Deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,

    });
  }
};