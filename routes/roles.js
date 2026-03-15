var express = require('express');
var router = express.Router();
const Role = require('../schemas/roles');
const User = require('../schemas/users');
const {
  handleValidation,
  createRoleRules,
  updateRoleRules,
  idParamRules,
} = require('../validators/roleValidator');

// Get all (chưa xóa mềm)
router.get('/', async function (req, res, next) {
  try {
    let result = await Role.find({ isDeleted: false });
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Get users theo role id: GET /roles/:id/users (phải đặt trước /:id)
router.get('/:id/users', idParamRules, handleValidation, async function (req, res, next) {
  try {
    let roleId = req.params.id;
    let result = await User.find({ isDeleted: false, role: roleId }).populate(
      'role'
    );
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Get by id
router.get('/:id', idParamRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await Role.findOne({ isDeleted: false, _id: id });
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: 'ID NOT FOUND' });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

// Create
router.post('/', createRoleRules, handleValidation, async function (req, res, next) {
  try {
    let newRole = new Role({
      name: req.body.name,
      description: req.body.description ?? '',
    });
    await newRole.save();
    res.send(newRole);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Update
router.put('/:id', idParamRules, updateRoleRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await Role.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedItem || updatedItem.isDeleted) {
      return res.status(404).send({ message: 'ID NOT FOUND' });
    }
    res.send(updatedItem);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Delete (soft delete)
router.delete('/:id', idParamRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await Role.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).send({ message: 'ID NOT FOUND' });
    }
    res.send(updatedItem);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
