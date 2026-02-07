const {
  Role,
  CaseType,
  Level,
  CasePermission,
  Heat,
  Event,
  Round,
  Case,
  Score,
  Team,
  Result,
  State
} = require("../models");

const userInclude = [
  {
    model: Role,
    attributes: ["name"],
    required: true,
  },
  {
    model: CasePermission,
    attributes: { exclude: ["id", "userId", "createdAt", "updateAt"] },
    required: false,
  },
];

const templateInclude = [
  {
    model: Level,
    attributes: ["name"],
    required: true,
  },
  {
    model: Event,
    attributes: { exclude: ["updatedAt"] },
    required: false,
  },
  {
    model: Heat,
    attributes: { exclude: ["updatedAt"] },
    required: false,
    include: [
      {
        model: Round,
        attributes: { exclude: ["updatedAt"] },
        required: false,
      },
    ],
  },
];

const eventInclude = [
  {
    model: Team,
    attributes: { exclude: ["createdAt", "updatedAt"] },
    required: false,
  },
  {
    model: State,
    attributes: { exclude: ["createdAt", "updatedAt"] },
    required: false,
  },
  {
    model: Result,
    attributes: { exclude: ["updatedAt"] },
    required: false,
    include: [
      {
        model: Heat,
        attributes: { exclude: ["createdAt", "updatedAt"] },
        required: false,
      },
      {
        model: Score,
        attributes: { exclude: ["updatedAt"] },
        required: false,
        include: [
          {
            model: Team,
            attributes: { exclude: ["createdAt", "updatedAt"] },
            required: false,
          },
        ]
      },
    ],
  },
];

const resultInclude = [
  {
    model: Heat,
    attributes: { exclude: ["createdAt", "updatedAt"] },
    required: false,
  },
  {
    model: Score,
    attributes: { exclude: ["updatedAt"] },
    required: false,
    include: [
      {
        model: Team,
        attributes: { exclude: ["createdAt", "updatedAt"] },
        required: false,
      },
    ]
  },
];

const heatInclude = [
  {
    model: Round,
    attributes: { exclude: ["createdAt", "updatedAt"] },
    required: false,
  },
  {
    model: Result,
    attributes: { exclude: ["updatedAt"] },
    required: false,
  },
];

const caseInclude = [
  {
    model: CaseType,
    attributes: ["name"],
    required: true,
  },
  {
    model: Level,
    attributes: ["name"],
    required: true,
  },
];

const roundInclude = [
  {
    model: Case,
    attributes: { exclude: ["createdAt", "updatedAt"] },
    required: false,
    include: [
      {
        model: CaseType,
    attributes: ['name'],
    require: false

      }
    ]
  },
];

module.exports = {
  caseInclude,
  userInclude,
  templateInclude,
  eventInclude,
  heatInclude,
  roundInclude,
  resultInclude
};
