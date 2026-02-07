const { Op } = require("sequelize");
const { templateInclude, heatInclude } = require("../helpers/includes");
const { Template, Heat, Level, Event, Round, Score } = require("../models");
const { deleteHeat } = require("../services/heat.service");
const { updateRound, createRound } = require("../services/round.service");

const getAllTemplates = async (req, res) => {
  try {
    const templates = await Template.findAll();
    return res.status(200).json({ templates });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getTemplatesByOwner = async (req, res) => {
  try {
    const userId = req.userId || "";
    const templates = await Template.findAll({
      where: { userId: userId },
      include: templateInclude,
      order: [["createdAt", "ASC"]],
    });

   

    return res.status(200).json({ templates });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getTemplateById = async (req, res) => {
  try {
    const id = req.params.id || "";
    const template = await Template.findOne({
      where: { id: id },
      include: templateInclude,
      order: [["createdAt", "ASC"]],
    });

    if (!template) {
      return res.status(400).json({ message: "Template is not found" });
    }
    return res.status(200).json({ template });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const create = async (req, res) => {
  try {
    const name = req.body.name || "";
    const level = req.body.level || "";
    const userId = req.userId;

    const dbLevel = await Level.findOne({ where: { name: level } });

    if (!dbLevel) {
      return res.status(400).json({ message: "Level is not valid" });
    }

    const newTemplate = await Template.create({
      userId: userId,
      levelId: dbLevel.id,
      name: name,
    });
    return res.status(200).json({ template: newTemplate });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};


const update = async (req, res) => {
  try {
    const id = req.params.id || "";
    const {
      name,
      firstDiscussionTime,
      presentationTime,
      secondDiscussionTime,
      commentaryTime,
      thirdDiscussionTime,
      responseTime,
      judgeQATime,
    } = req.body;
    const heats = req.body.heats || [];

    const dbTemplate = await Template.findOne({ where: { id: id } });
    if (!dbTemplate) {
      return res.status(400).json({ message: "Template is not found" });
    }
    const updatedTemplate = {
      name: name,
      firstDiscussionTime: firstDiscussionTime,
      presentationTime: presentationTime,
      secondDiscussionTime: secondDiscussionTime,
      commentaryTime: commentaryTime,
      thirdDiscussionTime: thirdDiscussionTime,
      responseTime: responseTime,
      judgeQATime: judgeQATime,
    };

    await Template.update(updatedTemplate, { where: { id: id } });

   
    // delete heat if it has templateId and not appear on heats by one query
    await Heat.destroy({
      where: {
        templateId: id,
        id: {
          [Op.notIn]: heats.map((heat) => heat.id),
        },
      },
    });

    for (const heat of heats) {
      const newHeat = await updateOrCreateHeat(id, heat);
      
      const roundData = heat.Rounds
        .filter(_round => _round.caseId)
        .map(_round => ({
          heatId: newHeat.id,
          caseId: _round.caseId,
          roundNumber: _round.roundNumber,
          stageNumber: 1,
        }));
    
      await Round.bulkCreate(roundData);
    }

    const template = await Template.findOne({
      where: { id: id },
      include: templateInclude,
    });

    return res
      .status(200)
      .json({ message: "Update Template successfully", template });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const destroy = async (req, res) => {
  try {
    const id = req.params.id || "";
    await Template.destroy({ where: { id: id } });

    return res.status(200).json({ message: "Delete template successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const updateOrCreateHeat = async (id, heat) => {
  let newHeat;
  if (heat.id) {
    await Heat.update({ heatNumber: heat.heatNumber }, { where: { id: heat.id } });
    await Round.destroy({ where: { heatId: heat.id } });
    newHeat = heat;
  } else {
    newHeat = await Heat.create({
      templateId: id,
      heatNumber: heat.heatNumber,
    });
  }
  return newHeat;
};
module.exports = {
  getAllTemplates,
  getTemplatesByOwner,
  getTemplateById,
  create,
  update,
  destroy,
};
