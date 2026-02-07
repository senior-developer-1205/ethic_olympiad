const { roundInclude } = require("../helpers/includes");
const { Round, Heat, Template, Event } = require("../models");

const getRoundByEventAndHeat = async (req, res) => {
  try {
    const eventId = req.query.eventId || "";
    const heatNumber = req.query.heatNumber || 0;
    const roundNumber = req.query.roundNumber || 0;
    const dbEvent = await Event.findOne({ where: { id: eventId } });
    if(!dbEvent) {
      return res.status(400).json({ message: "Event is not valid" });
    }

    const dbTemplate = await Template.findOne({ where: { id: dbEvent.templateId } });
    if(!dbTemplate) {
      return res.status(400).json({ message: "Template is not valid" });
    }

    const dbHeat = await Heat.findOne({ where: { templateId: dbTemplate.id, heatNumber: heatNumber } });
    if(!dbHeat) {
      return res.status(400).json({ message: "Heat is not valid" });
    }

    const dbRound = await Round.findOne({ 
      where: { heatId: dbHeat.id, roundNumber: roundNumber } ,
      include: roundInclude,
    });
    if(!dbRound) {
      return res.status(400).json({ message: "Round is not valid" });
    }
    return res.status(200).json({ round: dbRound, template: dbTemplate });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
}

const update = async (req, res) => {
  try {
    const id = req.params.id || "";
    const stageNumber = req.body.stageNumber;

    const dbRound = await Round.findOne({ where: { id: id } });
    if(!dbRound) {
      return res.status(400).json({ message: "Round is not valid" });
    }
    await Round.update({ stageNumber: stageNumber }, { where: { id: id } });

    return res.status(200).json({ message: "Update round successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error });
  }
}

module.exports = {
  getRoundByEventAndHeat,
  update,
};
