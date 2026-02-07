const { Heat, Round } = require("../models");

const deleteHeat = async (id) => {
  try {
    if(!id) return;
    await Round.destroy({ where: { heatId: id } });
    await Heat.destroy({ where: { id: id } });
    return true
  } catch (error) {
    throw error;
  }
}



module.exports = {
  deleteHeat,
}