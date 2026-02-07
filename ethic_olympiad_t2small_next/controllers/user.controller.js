const { Op } = require("sequelize");
const { MANAGER_ADMIN } = require("../constants/role");
const { userInclude } = require("../helpers/includes");
const { User, Role, CasePermission, Template, Case } = require("../models");
const { deleteTemplate } = require("../services/template.service");

const getAllUsers = async (req, res) => {
  try {
    const userId = req.userId;
    const dbUser = await User.findOne({
      where: { id: userId },
      include: userInclude,
    });
    if (dbUser.Role.name !== MANAGER_ADMIN) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const users = await User.findAll({
      include: userInclude,
      where: { id: { [Op.ne]: userId } },
      order: [
        ['createdAt', 'ASC'],
      ],
      attributes: { exclude: ['password', 'roleId'] },
    });
    return res.status(200).json({ users });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const update = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      role,
      hasJuniorCase,
      hasMiddleCase,
      hasSeniorCase,
      hasTertiaryCase,
    } = req.body;

    const dbUser = await User.findOne({ where: { id: id } });
    if (!dbUser) {
      return res.status(400).json({ message: "User is not found" });
    }

    const dbRole = await Role.findOne({ where: { name: role } });
    if (!dbRole) {
      return res.status(400).json({ message: "Role is not found" });
    }

    const dbCasePermission = await CasePermission.findOne({
      where: { userId: id },
    });
    if (!dbCasePermission) {
      return res.status(400).json({ message: "CasePermission is not found" });
    }

    await User.update(
      {
        roleId: dbRole.id,
      },
      {
        where: { id: id },
      }
    );

    await CasePermission.update(
      {
        hasJuniorCase: hasJuniorCase,
        hasMiddleCase: hasMiddleCase,
        hasSeniorCase: hasSeniorCase,
        hasTertiaryCase: hasTertiaryCase,
      },
      {
        where: { id: dbCasePermission.id },
      }
    );

    return res.status(200).json({ message: "Update User successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const destroy = async (req, res) => {
  try {
    const id = req.params.id;

    const dbUser = await User.findOne({ where: { id: id } });
    if (!dbUser) {
      return res.status(400).json({ message: "User is not found" });
    }

    const templates = await Template.findAll({ where: { userId: id } });
    for (const template of templates) {
      await deleteTemplate(template.id);
    }
    await CasePermission.destroy({ where: { userId: id } });

    await Case.destroy({ where: { creatorId: id } });

    await User.destroy({ where: { id: id } });

    return res.status(200).json({ message: "Delete user successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};
module.exports = {
  getAllUsers,
  update,
  destroy,
};
