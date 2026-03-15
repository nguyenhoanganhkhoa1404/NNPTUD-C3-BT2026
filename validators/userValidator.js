const { body, param, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({
    message: 'Validation failed',
    errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
  });
};

const createUserRules = [
  body('username').notEmpty().withMessage('username la bat buoc').trim(),
  body('password').notEmpty().withMessage('password la bat buoc'),
  body('email')
    .notEmpty()
    .withMessage('email la bat buoc')
    .isEmail()
    .withMessage('email khong hop le')
    .normalizeEmail(),
  body('fullName').optional().trim(),
  body('avatarUrl').optional().isURL().withMessage('avatarUrl phai la URL hop le'),
  body('status').optional().isBoolean().withMessage('status phai la true/false'),
  body('role').optional().isMongoId().withMessage('role phai la ObjectId hop le'),
  body('loginCount')
    .optional()
    .isInt({ min: 0 })
    .withMessage('loginCount phai la so nguyen >= 0'),
];

const updateUserRules = [
  body('username').optional().notEmpty().withMessage('username khong duoc rong').trim(),
  body('password').optional().notEmpty().withMessage('password khong duoc rong'),
  body('email')
    .optional()
    .isEmail()
    .withMessage('email khong hop le')
    .normalizeEmail(),
  body('fullName').optional().trim(),
  body('avatarUrl').optional().isURL().withMessage('avatarUrl phai la URL hop le'),
  body('status').optional().isBoolean().withMessage('status phai la true/false'),
  body('role').optional().isMongoId().withMessage('role phai la ObjectId hop le'),
  body('loginCount')
    .optional()
    .isInt({ min: 0 })
    .withMessage('loginCount phai la so nguyen >= 0'),
];

const enableDisableRules = [
  body('email')
    .notEmpty()
    .withMessage('email la bat buoc')
    .isEmail()
    .withMessage('email khong hop le')
    .normalizeEmail(),
  body('username').notEmpty().withMessage('username la bat buoc').trim(),
];

const idParamRules = [param('id').isMongoId().withMessage('id phai la ObjectId hop le')];

module.exports = {
  handleValidation,
  createUserRules,
  updateUserRules,
  enableDisableRules,
  idParamRules,
};
