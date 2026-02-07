const { VIDEO_CASE, TEXT_CASE } = require("../constants/caseType");
const { JUNIOR, SENIOR, MIDDLE, TERTIARY } = require("../constants/level");
const { MANAGER } = require("../constants/role");
const { caseInclude, userInclude } = require("../helpers/includes");
const { Case, CaseType, Level, User, Round } = require("../models");

const getAllCases = async (req, res) => {
  try {
    const cases = await Case.findAll({ include: caseInclude });
    return res.status(200).json({ cases });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getCasesByOwner = async (req, res) => {
  try {
    const userId = req.userId;
    const level = req.query.level;
    if (level) {
      const dbLevel = await Level.findOne({ where: { name: level } });
      if (!dbLevel) {
        return res.status(400).json({ message: "Level is not valid" });
      }
      const cases = await Case.findAll({
        include: caseInclude,
        where: { creatorId: userId, levelId: dbLevel.id, deletedAt: null },
        order: [["createdAt", "ASC"]],
      });
      const dbUser = await User.findOne({where: {id: userId}, include: userInclude});
      if(dbUser.Role.name === MANAGER) {
        const adminUsers = await User.findAll({where: {roleId: 2}}); 
        const adminCases = [];
        for(const user of adminUsers) {
          const casesAdmin = await Case.findAll({
            include: caseInclude,
            where: { creatorId: user.id, levelId: dbLevel.id, deletedAt: null },
            order: [["createdAt", "ASC"]],
          });
          adminCases.push(...casesAdmin);
        }
      return res.status(200).json({ cases: [...cases, ...adminCases] });

    }

      return res.status(200).json({ cases });
    }
    const cases = await Case.findAll({
      include: caseInclude,
      where: { creatorId: userId },
    });
    return res.status(200).json({ cases });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const create = async (req, res) => {
  try {
    const { name, question, caseBody, videoUrl } = req.body;
    const level = req.body.level || "";
    const caseType = req.body.caseType || "";
    const userId = req.userId;

    const dbLevel = await Level.findOne({ where: { name: level } });
    if (!dbLevel) {
      return res.status(400).json({ message: "Level is not valid" });
    }

    const dbCaseType = await CaseType.findOne({ where: { name: caseType } });
    if (!dbCaseType) {
      return res.status(400).json({ message: "Case type is not valid" });
    }

    const dbUser = await User.findOne({
      include: userInclude,
      where: { id: userId },
    });
    if (
      dbUser.Role.name === MANAGER &&
      ((!dbUser.CasePermission.hasJuniorCase && level === JUNIOR) ||
        (!dbUser.CasePermission.hasMiddleCase && level === MIDDLE) ||
        (!dbUser.CasePermission.hasSeniorCase && level === SENIOR) ||
        (!dbUser.CasePermission.hasTertiaryCase && level === TERTIARY))
    ) {
      return res.status(400).json({
        message: `You don't have permission to create case with level ${level}`,
      });
    }
    if(dbCaseType.name === VIDEO_CASE) {

      const newCase = await Case.create({
        caseTypeId: dbCaseType.id,
        levelId: dbLevel.id,
        creatorId: userId,
        name: name,
        question: question,
        caseBody: "",
        videoUrl: videoUrl,
      });
      return res.status(200).json({ newCase });
    } else {
      const newCase = await Case.create({
        caseTypeId: dbCaseType.id,
        levelId: dbLevel.id,
        creatorId: userId,
        name: name,
        question: question,
        caseBody: caseBody,
        videoUrl: "",
      });
      return res.status(200).json({ newCase });
    }

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const update = async (req, res) => {
  try {
    const { name, question, caseBody, videoUrl } = req.body;
    const id = req.params.id;

    const dbCase = await Case.findOne({
      include: caseInclude,
      where: { id: id },
    });
    if (!dbCase) {
      return res.status(400).json({ message: "Case is not found" });
    }

    const updatedCase = {
      name: name,
      question: question,
    };
    if (dbCase.CaseType.name === TEXT_CASE) {
      updatedCase.caseBody = caseBody;
    } else if (dbCase.CaseType.name === VIDEO_CASE) {
      updatedCase.videoUrl = videoUrl;
    }

    await Case.update(updatedCase, { where: { id: id } });

    return res.status(200).json({ message: "Update case successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const softDelete = async (req, res) => {
  try {
    const id = req.params.id;

    const dbCase = await Case.findOne({ where: { id: id } });
    if (!dbCase) {
      return res.status(400).json({ message: "Case is not found" });
    }
    const dbRound = await Round.findOne({ where: { caseId: id } });
    if (dbRound) {
      const updatedCase = {
        deletedAt: new Date(),
      };
      await Case.update(updatedCase, { where: { id: id } });
    }
    await Case.destroy({ where: { id: id } });

    return res.status(200).json({ message: "Delete case successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

module.exports = {
  getAllCases,
  getCasesByOwner,
  create,
  update,
  softDelete,
};
