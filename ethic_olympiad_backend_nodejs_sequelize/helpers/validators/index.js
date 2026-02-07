const FastestValidator = require('fastest-validator')
const validator = new FastestValidator()

// Schemas
const schemas = require('./schemas')

// Validate functions
const validateUser = (user) => validator.validate(user, schemas.userSchema)
const validateTemplate = (template) => validator.validate(template, schemas.TemplateSchema)


module.exports = {
    validateUser,
    validateTemplate,
}