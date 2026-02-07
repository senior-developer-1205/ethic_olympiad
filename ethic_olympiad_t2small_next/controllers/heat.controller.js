const { heatInclude } = require("../helpers/includes");
const { Heat, Template, Event, Team, Result, Score } = require("../models");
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
    const templateId = req.query.templateId;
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
      where: { eventId: eventId, judgeName: judgeName },
      raw: true,
    });

    const heats = dbHeats.map((heat) => {
      const filter = dbResults.filter((result) => result.heatId === heat.id);
      if (filter.length) {
        console.log(filter[0].id);
        heat.result = filter[0]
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
  try {
    const { teamA, teamB, judgeName } = req.body;
    const heatId = req.query.heatId || "";
    const eventId = req.query.eventId || "";

    const dbHeat = await Heat.findOne({ where: { id: heatId } });
    if (!dbHeat) {
      return res.status(400).json({ message: "Heat is not found" });
    }

    const dbEvent = await Event.findOne({ where: { id: eventId } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    var winner = "Draw";
    if (teamA.total > teamB.total) {
      const dbTeam = await Team.findOne({ where: { id: teamA.teamId } });
      winner = dbTeam.name;
    } else if (teamA.total < teamB.total) {
      const dbTeam = await Team.findOne({ where: { id: teamB.teamId } });
      winner = dbTeam.name;
    }

    const dbResult = await Result.findOne({
      where: { eventId: eventId, judgeName: judgeName, heatId: heatId },
    });
    var resultId = "";
    if (!dbResult) {
      const newResult = await Result.create({
        heatId: dbHeat.id,
        eventId: dbEvent.id,
        judgeName: judgeName,
        winner: winner,
      });
      resultId = newResult.id;
    } else {
      resultId = dbResult.id;
      await Result.update({ winner: winner }, { where: { id: dbResult.id } });
      await Score.destroy({ where: { resultId: dbResult.id } });
    }

    if (resultId) {
      await createScore({
        ...teamA,
        resultId: resultId,
        heatId: dbHeat.id,
        name: "Team A",
      });
      await createScore({
        ...teamB,
        resultId: resultId,
        heatId: dbHeat.id,
        name: "Team B",
      });
    }

    return res.status(200).json({ message: "Scored successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

module.exports = {
  getAllHeats,
  getHeatsByTemplateId,
  getHeatsByEventId,
  scoreTheHeat,
};
