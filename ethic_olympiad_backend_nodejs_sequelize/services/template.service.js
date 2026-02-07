const { Event, Heat, Template } = require("../models");
const { deleteEvent } = require("./event.service");
const { deleteHeat } = require("./heat.service");

const deleteTemplate = async (id) => {
  try {
    // if(!id){
    //   return false
    // }
    // const dbTemplate = await Template.findOne({ where: { id: id }});
    // if (!dbTemplate) {
    //   return res.status(400).json({ message: "Template is not found" });
    // }

    // const heats = await Heat.findAll({ where: { templateId: id }});
    // heats.forEach(async (heat, index) => {
    //   await deleteHeat(heat.id);
    // })

    // const events = await Event.findAll({ where: { templateId: id }});
    // for (const event of events) {
    //   await deleteEvent(event.id);
    // }

    await Template.destroy({ where: { id: id } });
    return true
  } catch (error) {
    throw error;
  }
}



module.exports = {
  deleteTemplate,
}