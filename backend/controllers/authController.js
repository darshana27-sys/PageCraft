const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {createUser, getUserByEmail} = require("../models/User");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await getUserByEmail(normalizedEmail);

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await createUser({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: result.insertedId,
        name,
        email: normalizedEmail,
      }
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    res.status(500).json({
      message: "Registration failed",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if(!email || !password){
      return res.status(400).json({
        message: "Email and password are required"
      });
    }
  
    const normalizedEmail= email.trim().toLowerCase();
    const user = await getUserByEmail(normalizedEmail);

    if (!user){
       return res.status(401).json({
                message: "Invalid email or password"
            });
    }

    const passwordMatch = await bcrypt.compare(
      password,
          user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      }
    });
  } catch (error) {
    console.error("Login error",error.message);
    res.status(500).json({
      message: "Login failed"
    });
  }
};

module.exports = {
  register,
  login,
};
