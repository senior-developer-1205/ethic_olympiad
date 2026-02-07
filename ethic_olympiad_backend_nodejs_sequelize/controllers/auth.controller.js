const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Role, CasePermission, Invitation, Event, Template } = require("../models");
const { MANAGER } = require("../constants/role");
const { userInclude } = require("../helpers/includes");

const register = async (req, res) => {
  try {
    const { name = "" , email = "", password = "", invitationId = "" } = req.body;

    const dbInvitation = await Invitation.findOne({where: {id: invitationId}});
    if (!dbInvitation) {
      return res.status(400).json({ message: "Invite not accepted, could not create user" });
    }
    const currentDate = new Date();
    if (dbInvitation.isExpired || dbInvitation.expirationTime <= currentDate) {
      return res.status(400).json({ message: "Invite expired, could not create user" });
    }

    const existingUser = await User.findOne({ where: { email: email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const role = await Role.findOne({ where: { name: MANAGER } });
    if (!role) {
      return res.status(400).json({ message: "Failed to create account" });
    }
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      roleId: role.id,
    });

    await CasePermission.create({
      userId: newUser.id,
    });

    await Invitation.update({ isExpired: true }, { where: { id: invitationId } });

     const token = jwt.sign({ userId: newUser.id }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Create account successfully",
      token,
      user: newUser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to create account", error: error });
  }
};

const login = async (req, res) => {
  try {
    const { email = "", password = "" } = req.body;

    const user = await User.findOne({
      include: userInclude,
      where: { email },
      attributes: { exclude: ["roleId"] },
    });

    if (!user) {
      return res.status(400).json({ message: "Email is not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ userId: user.id }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Logged in successfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Logged in failed", error: error });
  }
};

const loginEvent = async (req, res) => {
  try {
    const { name = "", password = "" } = req.body;
    const id = req.params.id || "";

    const dbEvent = await Event.findOne({ where: { id: id } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }
    if(dbEvent.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ judgeName: name }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Logged in successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Logged in failed", error: error });
  }
};

const loginEventAsAdmin = async (req, res) => {
  try {
    const { email = "", password = "" } = req.body;
    const eventId = req.params.id || "";

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ message: "Email is not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const dbEvent = await Event.findOne({ where: { id: eventId } });
    if(!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    const dbTemplate = await Template.findOne({ where: { id: dbEvent.templateId } });
    if(!dbTemplate) {
      return res.status(400).json({ message: "Template is not found" });
    }

    if(dbTemplate.userId !== user.id) {
      return res.status(401).json({ message: "Permission denied" });
    }

    const token = jwt.sign({ userId: user.id }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Logged in successfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Logged in failed", error: error });
  }
};

const getJudgeAdmin = async (req, res) => {
  try {
    const eventId = req.params.eventId || "";
    const userId = req.userId || "";
    const user = await User.findOne({
      include: userInclude,
      where: { id: userId },
      attributes: { exclude: ["password", "roleId"] },
    });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const dbEvent = await Event.findOne({ 
      where: { id: eventId },
      include: [
        {
          model: Template,
          attributes: { exclude: ["updatedAt"] },
          required: false,
        }
      ],
     });
    if(!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    if(dbEvent.Template.userId !== user.id) {
      return res.status(401).json({ message: "Permission denied" });
    }

    const token = jwt.sign({ userId: user.id }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });
    return res.status(200).json({
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getUser = async (req, res) => {
  try {
    const userId = req.userId || "";
    const user = await User.findOne({
      include: userInclude,
      where: { id: userId },
      attributes: { exclude: ["password", "roleId"] },
    });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const token = jwt.sign({ userId: user.id }, "ACCESS_TOKEN_SECRET", {
      expiresIn: "1d",
    });
    return res.status(200).json({
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

module.exports = {
  register,
  login,
  loginEvent,
  loginEventAsAdmin,
  getUser,
  getJudgeAdmin,
};
