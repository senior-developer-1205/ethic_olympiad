const { Event, Team, Score, Result } = require("../models");

const deleteEvent = async (id) => {
  try {
    if(!id) return;
    const results = await Result.findAll({ where: { eventId: id } });
    for (const result of results) {
      await Score.destroy({ where: { resultId: result.id } });
      await result.destroy();
    }
    await Team.destroy({ where: { eventId: id } });
    await Event.destroy({ where: { id: id } });
    return true
  } catch (error) {
    throw error;
  }
}



module.exports = {
  deleteEvent,
}