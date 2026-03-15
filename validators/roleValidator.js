const { body, param, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({
    message: 'Validation failed',
    errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
  });
};

const createRoleRules = [
  body('name').notEmpty().withMessage('name la bat buoc').trim(),
  body('description').optional().trim(),
];

const updateRoleRules = [
  body('name').optional().notEmpty().withMessage('name khong duoc rong').trim(),
  body('description').optional().trim(),
];

const idParamRules = [param('id').isMongoId().withMessage('id phai la ObjectId hop le')];

module.exports = {
  handleValidation,
  createRoleRules,
  updateRoleRules,
  idParamRules,
};
