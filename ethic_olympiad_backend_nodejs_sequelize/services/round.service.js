const { Round, Heat, Case } = require("../models");

const createRound = async (round) => {
  try {
    if(!round) return
    const dbHeat = await Heat.findOne({ where: { id: round.heatId } });
    const dbCase = await Case.findOne({ where: { id: round.caseId } });
    if(!dbHeat || !dbCase) {
      throw new Error("Heat or case is not valid");
    } else {
        const newRound = await Round.create(round);
        return newRound;
    }
  } catch (error) {
    throw error;
  }
}

const updateRound = async (round) => {
  try {
    if(!round) return
    const dbHeat = await Heat.findOne({ where: { id: round.heatId } });
    const dbCase = await Case.findOne({ where: { id: round.caseId } });
    if(!dbHeat || !dbCase) {
      throw new Error("Heat or case is not valid");
    } else {
        const updatedRound = await Round.update(round, { where: { id: round.id } });
        return updatedRound;
    }
  } catch (error) {
    throw error;
  }
}


module.exports = {
    createRound,
    updateRound,
}