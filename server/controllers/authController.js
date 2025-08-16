const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate unique ID based on role
async function generateUniqueId(role) {
  let prefix = role === "doctor" ? "DOC" : "PAT";
  let lastUser = await User.findOne({ role }).sort({ createdAt: -1 });
  
  if (!lastUser) {
    return `${prefix}-10000`;
  } else {
    let lastIdNum = parseInt(lastUser.uniqueId.split("-")[1]);
    return `${prefix}-${lastIdNum + 1}`;
  }
}

// Registration
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, dob, gender, bloodGroup, contact, address, role, email, password } = req.body;

    // Check if email exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    // Generate Unique ID
    const uniqueId = await generateUniqueId(role);

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      uniqueId,
      firstName,
      lastName,
      dob,
      gender,
      bloodGroup,
      contact,
      address,
      role,
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully", uniqueId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { uniqueId, password } = req.body;

    // Find user
    const user = await User.findOne({ uniqueId });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    console.log(res.data);
    res.json({ message: "Login successful", token, uniqueId: user.uniqueId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
