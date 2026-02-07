const { Heat, Score, Team } = require("../models");

const createScore = async (score) => {
  try {
    if(!score) return;
    const dbHeat = await Heat.findOne({ where: { id: score.heatId } });
    if (!dbHeat) {
      return res.status(400).json({ message: "Heat is not found" });
    }
    const dbTeam = await Team.findOne({ where: { id: score.teamId } });
    if (!dbTeam) {
      return res.status(400).json({ message: "Team is not found" });
    }
    await Score.create(score);
  } catch (error) {
    throw error;
  }
}



module.exports = {
  createScore,
}