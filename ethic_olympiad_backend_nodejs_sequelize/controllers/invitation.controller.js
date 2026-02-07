const { Op } = require("sequelize");
const { MANAGER_ADMIN } = require("../constants/role");
const { userInclude } = require("../helpers/includes");
const { Invitation, User } = require("../models");

const getAllInvitations = async (req, res) => {
  try {
    const invitations = await Invitation.findAll();
    return res.status(200).json({ invitations });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getInvitationsByOwner = async (req, res) => {
  try {
    const userId = req.userId;
    const invitations = await Invitation.findAll({
      where: { creatorId: userId, isExpired: false, expirationTime: { [Op.gt]: new Date() } },
      order: [["createdAt", "ASC"]],
    });
    return res.status(200).json({ invitations });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const create = async (req, res) => {
  try {
    const userId = req.userId;
    const name = req.body.name;
    const email = req.body.email;

    const dbUser = await User.findOne({
      where: { id: userId },
      include: userInclude,
    });
    if (dbUser.Role.name !== MANAGER_ADMIN) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const currentDate = new Date();
    const invitationExpire = parseInt(process.env.INVITATION_EXPIRE) || 72;
    const expirationTime = new Date(currentDate.getTime() + invitationExpire * 60 * 60 * 1000);

    
    const newInvitation = await Invitation.create({
      name: name,
      email: email,
      creatorId: userId,
      isExpired: false,
      expirationTime: expirationTime
    })
    const inviteUrl = `${process.env.FE_URL}/management/register/${newInvitation.id}`;
    await Invitation.update({ inviteUrl: inviteUrl }, { where: { id: newInvitation.id } });
    
    newInvitation.inviteUrl = inviteUrl
    return res.status(200).json({ invitation: newInvitation });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const update = async (req, res) => {
  try {
    const isExpired = req.body.isExpired;
    const id = req.params.id || "";

    const dbInvitation = await Invitation.findOne({ where: { id: id } });
    if (!dbInvitation) {
      return res.status(400).json({ message: "Invitation is not found" });
    }
    await Invitation.update({ isExpired: isExpired }, { where: { id: id } });

    return res.status(200).json({ message: "Update invitation successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const destroy = async (req, res) => {
  try {
    const id = req.params.id || "";

    const dbInvitation = await Invitation.findOne({ where: { id: id } });
    if (!dbInvitation) {
      return res.status(400).json({ message: "Invitation is not found" });
    }
    await Invitation.destroy({ where: { id: id } });
    return res.status(200).json({ message: "Delete invitation successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

module.exports = {
  getAllInvitations,
  getInvitationsByOwner,
  create,
  update,
  destroy,
};
