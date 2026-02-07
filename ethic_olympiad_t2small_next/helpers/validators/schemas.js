const userSchema = {
    name: { type: 'string', optional: true },
    email: { type: 'string', optional: true },
    password: { type: 'string', optional: true },
}

const templateSchema = {
    name: { type: 'string', optional: true },
    level: { type: 'string', optional: true },
}


module.exports = {
    userSchema,
    templateSchema,
}