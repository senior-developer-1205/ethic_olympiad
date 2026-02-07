const createCsvWriter = require("csv-writer").createObjectCsvWriter;
const fs = require("fs");
const { heatInclude, eventInclude } = require("../helpers/includes");
const { Event, Team, Template, Heat, State, Result } = require("../models");
const { deleteEvent } = require("../services/event.service");
const { Op } = require("sequelize");

const getAllEvents = async (req, res) => {
  try {
    const events = await Event.findAll();
    return res.status(200).json({ events });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getEventsByTemplateId = async (req, res) => {
  try {
    const userId = req.userId || "";
    const templates = await Event.findAll({
      include: eventInclude,
      where: { userId: userId },
    });
    return res.status(200).json({ templates });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getEventById = async (req, res) => {
  try {
    const id = req.params.id || "";
    const event = await Event.findOne({
      where: { id: id },
      include: eventInclude,
    });
    if (!event) {
      return res.status(400).json({ message: "Event is not found" });
    }
    return res.status(200).json({ event });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const getEventAndHeatsByEventId = async (req, res) => {
  try {
    const eventId = req.params.eventId || "";

    const dbEvent = await Event.findOne({
      where: { id: eventId },
      raw: true,
    });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not valid" });
    }

    const teams = await Team.findAll({ where: { eventId: eventId } });
    const states = await State.findAll({ where: { eventId: eventId } });
    const dbResults = await Result.findAll({
      where: {
        eventId: dbEvent.id,
        deletedAt: null,
      },
      include: [
        {
          model: Heat,
          attributes: { exclude: ["createdAt", "updatedAt"] },
          required: false,
        },
      ]
    });
    const event = {
      ...dbEvent,
      Results: dbResults,
      Teams: teams,
      States: states,
    };

    const dbHeats = await Heat.findAll({
      where: { templateId: dbEvent.templateId },
      include: heatInclude,
    });

    return res.status(200).json({
      event: event,
      heats: dbHeats,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const create = async (req, res) => {
  try {
    const templateId = req.body.templateId || "";
    const name = req.body.name || "";
    const password = req.body.password || "";

    const dbTemplate = await Template.findOne({ where: { id: templateId } });
    if (!dbTemplate) {
      return res.status(400).json({ message: "Template is not valid" });
    }
    const currentDate = new Date();
    const eventExpire = parseInt(process.env.EVENT_EXPIRE) || 72;
    const expirationTime = new Date(
      currentDate.getTime() + eventExpire * 60 * 60 * 1000
    );

    const event = await Event.create({
      templateId: templateId,
      name: name,
      password: password,
      hasStarted: false,
      expirationTime: expirationTime,
    });

    return res.status(200).json({ event });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const update = async (req, res) => {
  try {
    const id = req.params.id || "";
    const teams = req.body.teams;
    const name = req.body.name ;
    const password = req.body.password ;
    const hasStarted = req.body.hasStarted;
   

    const updatedEvent = {
      name,
      password,
      hasStarted,
    };

    if (hasStarted == true) {
      const currentDate = new Date();
      const eventExpire = parseInt(process.env.EVENT_EXPIRE) || 72;
      const expirationTime = new Date(
        currentDate.getTime() + eventExpire * 60 * 60 * 1000
      );
      updatedEvent.expirationTime = expirationTime;
    }
    await Event.update(updatedEvent, { where: { id: id } });
    if(teams){
      await Team.update({ deletedAt: new Date() }, { where: { eventId: id } });

      const teamsToUpdate = [];
      const teamsToCreate = [];

      teams.forEach(team => {
        if (team.id) {
          teamsToUpdate.push({
            id: team.id,
            name: team.name,
            isActive: team.isActive,
            deletedAt: null,
          });
        } else if (team.name) {
          teamsToCreate.push({
            eventId: id,
            name: team.name,
            isActive: team.isActive || false,
          });
        }
      });

      await Promise.all([
        ...teamsToUpdate.map(team => Team.update(team, { where: { id: team.id } })),
        Team.bulkCreate(teamsToCreate),
      ]);
    }

    return res.status(200).json({ message: "Update Event successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const updateResultStateByEvent = async (req, res) => {
  try {
    const id = req.params.id || "";
    const { heatNumber = 0, roundNumber, stageNumber, judgeName = "" } = req.body;

    const dbEvent = await Event.findOne({ where: { id: id } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    const dbHeat = await Heat.findOne({
      where: { templateId: dbEvent.templateId, heatNumber: heatNumber },
    });
    if (!dbHeat) {
      return res.status(400).json({ message: "Heat is not found" });
    }

    const dbState = await State.findOne({
      where: { eventId: dbEvent.id, judgeName: judgeName },
    });
    if (dbState) {
      await State.update(
        {
          heatId: dbHeat.id,
          activeHeat: heatNumber,
          activeRound: roundNumber,
          activeStage: stageNumber,
        },
        { where: { id: dbState.id } }
      );
    } else {
      await State.create({
        heatId: dbHeat.id,
        eventId: id,
        activeHeat: heatNumber,
        activeRound: roundNumber,
        activeStage: stageNumber,
        judgeName: judgeName,
      });
    }

    return res.status(200).json({ message: "Update event state successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const resetEventById = async (req, res) => {
  try {
    const id = req.params.id || "";

    const dbEvent = await Event.findOne({ where: { id: id } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }

    await Promise.all([
      State.destroy({ where: { eventId: id } }),
      Result.update({ deletedAt: new Date() }, { where: { eventId: id } }),
      Team.update({ isActive: false }, { where: { eventId: id } })
    ]);

    return res.status(200).json({ message: "Reset event successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};

const exportEventById = async (req, res) => {
  const id = req.params.eventId || "";

  const dbEvent = await Event.findOne({
    where: { id: id },
    include: eventInclude,
  });
  if (!dbEvent) {
    return res.status(400).json({ message: "Event is not found" });
  }

  const exportData = [];
  for (const result of dbEvent.Results) {
    const teamA = result.Scores.filter((item) => item.name === "Team A")[0];
    const teamB = result.Scores.filter((item) => item.name === "Team B")[0];
    const data = {
      judgeName: result.judgeName,
      heatNumber: result.Heat.heatNumber,
      teamA: teamA.Team.name,
      teamB: teamB.Team.name,
      honorableA: teamA.honorable,
      honorableB: teamB.honorable,
      "scoreA.centrality": teamA.centrality,
      "scoreA.thoughtfulness": teamA.thoughtfulness,
      "scoreA.response": teamA.response,
      "scoreA.judgeResponse": teamA.judgeResponse,
      "scoreA.commentary": teamA.commentary,
      "scoreA.respectful": teamA.respectful,
      "scoreB.centrality": teamB.centrality,
      "scoreB.thoughtfulness": teamB.thoughtfulness,
      "scoreB.response": teamB.response,
      "scoreB.judgeResponse": teamB.judgeResponse,
      "scoreB.commentary": teamB.commentary,
      "scoreB.respectful": teamB.respectful,
      "scoreA.total": teamA.total,
      "scoreB.total": teamB.total,
      winner: result.winner,
    };
    exportData.push(data);
  }

  // Sort expoerData by judgeName and heatNumber
  exportData.sort((a, b) => {
    if (a.judgeName > b.judgeName) {
      return 1;
    } else if (a.judgeName < b.judgeName) {
      return -1;
    } else {
      return a.heatNumber - b.heatNumber;
    }
  });

  // const fileName = dbEvent.name.split(" ").join("_") + ".csv";
  const fileName = "public/data.csv";
  const csvWriter = createCsvWriter({
    path: fileName,
    header: [
      { id: "judgeName", title: "judgeName" },
      { id: "heatNumber", title: "heatNumber" },
      { id: "teamA", title: "teamA" },
      { id: "teamB", title: "teamB" },
      { id: "honorableA", title: "honorableA" },
      { id: "honorableB", title: "honorableB" },
      { id: "scoreA.centrality", title: "scoreA.centrality" },
      { id: "scoreA.thoughtfulness", title: "scoreA.thoughtfulness" },
      { id: "scoreA.response", title: "scoreA.response" },
      { id: "scoreA.judgeResponse", title: "scoreA.judgeResponse" },
      { id: "scoreA.commentary", title: "scoreA.commentary" },
      { id: "scoreA.respectful", title: "scoreA.respectful" },
      { id: "scoreB.centrality", title: "scoreB.centrality" },
      { id: "scoreB.thoughtfulness", title: "scoreB.thoughtfulness" },
      { id: "scoreB.response", title: "scoreB.response" },
      { id: "scoreB.judgeResponse", title: "scoreB.judgeResponse" },
      { id: "scoreB.commentary", title: "scoreB.commentary" },
      { id: "scoreB.respectful", title: "scoreB.respectful" },
      { id: "scoreA.total", title: "scoreA.total" },
      { id: "scoreB.total", title: "scoreB.total" },
      { id: "winner", title: "winner" },
    ],
  });

  csvWriter
    .writeRecords(exportData)
    .then(() => {
      res.download(fileName, fileName, (err) => {
        if (err) {
          console.error(err);
        }
        fs.unlinkSync("public/data.csv"); // Xóa file
      });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send("Internal Server Error");
    });
};

const destroy = async (req, res) => {
  try {
    const id = req.params.id || "";

    const dbEvent = await Event.findOne({ where: { id: id } });
    if (!dbEvent) {
      return res.status(400).json({ message: "Event is not found" });
    }
    await Event.destroy({ where: { id: id } });

    return res.status(200).json({ message: "Delete event successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
};
module.exports = {
  getAllEvents,
  getEventsByTemplateId,
  getEventById,
  getEventAndHeatsByEventId,
  create,
  update,
  updateResultStateByEvent,
  destroy,
  resetEventById,
  exportEventById,
};
