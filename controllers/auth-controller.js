const Users = require("../models/user");
const HttpStatusCode = require("../utils/status-code");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { name, email, password, phoneNumber, address } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Users.create({
      name,
      email,
      password: hashedPassword,
      phoneNumber,
      address,
    });
    return res.status(HttpStatusCode.CREATED).json({
      message: "user registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR,
    });
  }
};

const login = async (req, res) => {
  try {
    // check email exist
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "email and password are required",
        status: HttpStatusCode.BAD_REQUEST,
      });
    }
    const user = await Users.findOne({ email }).select("+password");
    if (!user) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "Invalid email or password",
        status: HttpStatusCode.BAD_REQUEST,
      });
    }

    // compare password
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "Invalid email or password",
        status: HttpStatusCode.BAD_REQUEST,
      });
    }

    // create token
    const secret = process.env.JWT_SECRET || "myfallbacksecret";
    const token = jwt.sign({ id: user._id, email: user.email }, secret, {
      expiresIn: "1h",
    });

    // send response
    return res.status(HttpStatusCode.OK).json({
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR,
    });
  }
};

module.exports = { register, login };
