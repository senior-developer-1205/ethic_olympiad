const authRouter = require('./auth.route');
const templateRouter = require('./template.route');
const caseRouter = require('./case.route');
const heatRouter = require('./heat.route');
const roundRouter = require('./round.route');
const eventRouter = require('./event.route');
const invitationRouter = require('./invitation.route');
const userRouter = require('./user.route');

module.exports = {
    auth: authRouter,
    template: templateRouter,
    case: caseRouter,
    heat: heatRouter,
    round: roundRouter,
    event: eventRouter,
    user: userRouter,
    invitation: invitationRouter,
}