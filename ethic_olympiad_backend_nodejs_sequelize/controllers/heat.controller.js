const { heatInclude } = require("../helpers/includes");
const { Heat, Template, Event, Team, Result, Score, sequelize } = require("../models");
const { createScore } = require("../services/score.service");

const getAllHeats = async (req, res) => {
  try {
    const templates = await Heat.findAll();
    return res.status(200).json({ templates });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getHeatsByTemplateId = async (req, res) => {
  try {
    const templateId = req.query.templateId || "";
    const heat = await Heat.findAll({
      where: { templateId: templateId },
    });
    return res.status(200).json({ heat });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getHeatsByEventId = async (req, res) => {
  try {
    const eventId = req.params.eventId || "";
    const judgeName = req.query.judgeName || "";

    const dbEvent = await Event.findOne({ where: { id: eventId } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    const dbTemplate = await Template.findOne({
      where: { id: dbEvent.templateId },
    });
    if (!dbTemplate) {
      return res.status(400).json({ message: "Template is not found" });
    }

    const dbHeats = await Heat.findAll({
      where: { templateId: dbTemplate.id },
      order: [["heatNumber", "ASC"]],
      raw: true,
    });

    const dbResults = await Result.findAll({
      where: { eventId: eventId, judgeName: judgeName, deletedAt: null },
      raw: true,
    });

    const heats = dbHeats.map((heat) => {
      const filter = dbResults.filter((result) => result.heatId === heat.id);
      if (filter.length) {
        heat.result = filter[0];
      }
      return heat;
    });

    return res.status(200).json({ heats });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const scoreTheHeat = async (req, res) => {
  const { teamA, teamB } = req.body;
  const judgeName = req.body.judgeName || "";
  const heatId = req.query.heatId || "";
  const eventId = req.query.eventId || "";
  
  try {
    const result = await sequelize.transaction(async (t) => {
      const [dbHeat, dbEvent] = await Promise.all([
        Heat.findOne({ where: { id: heatId }, transaction: t }),
        Event.findOne({ where: { id: eventId }, transaction: t }),
      ]);
  
      if (!dbHeat) {
        throw new Error("Heat is not found");
      }
  
      if (!dbEvent) {
        throw new Error("Event is not found");
      }
  
      const winner = teamA.total > teamB.total ? teamA.teamId : teamA.total < teamB.total ? teamB.teamId : "Draw";
  
      const [dbResult, created] = await Result.findOrCreate({
        where: { eventId: eventId, judgeName: judgeName, heatId: heatId, deletedAt: null },
        defaults: {
          heatId: dbHeat.id,
          eventId: dbEvent.id,
          judgeName: judgeName,
          winner: winner,
        },
        transaction: t,
      });
  
      if (!created) {
        await Promise.all([
          Result.update({ winner: winner, judgeName: judgeName }, { where: { id: dbResult.id }, transaction: t }),
          Score.destroy({ where: { resultId: dbResult.id }, transaction: t }),
        ]);
      }
  
      await Promise.all([
        Score.create({ ...teamA, resultId: dbResult.id, heatId: dbHeat.id, name: "Team A" }, { transaction: t }),
        Score.create({ ...teamB, resultId: dbResult.id, heatId: dbHeat.id, name: "Team B" }, { transaction: t }),
      ]);
  
      return dbResult.id;
    });
  
    res.status(200).json({ message: "Result saved successfully", resultId: result });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAllHeats,
  getHeatsByTemplateId,
  getHeatsByEventId,
  scoreTheHeat,
};
