var express = require('express');
var router = express.Router();
const User = require('../schemas/users');
const {
  handleValidation,
  createUserRules,
  updateUserRules,
  enableDisableRules,
  idParamRules,
} = require('../validators/userValidator');

// POST /enable — truyền email và username, nếu đúng thì set status = true (phải đặt trước /:id)
router.post('/enable', enableDisableRules, handleValidation, async function (req, res, next) {
  try {
    const { email, username } = req.body;
    let user = await User.findOne({
      isDeleted: false,
      email,
      username,
    });
    if (!user) {
      return res.status(404).send({ message: 'Khong tim thay user khop thong tin' });
    }
    user.status = true;
    await user.save();
    const populated = await User.findById(user._id).populate('role');
    res.send(populated);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// POST /disable — truyền email và username, nếu đúng thì set status = false
router.post('/disable', enableDisableRules, handleValidation, async function (req, res, next) {
  try {
    const { email, username } = req.body;
    let user = await User.findOne({
      isDeleted: false,
      email,
      username,
    });
    if (!user) {
      return res.status(404).send({ message: 'Khong tim thay user khop thong tin' });
    }
    user.status = false;
    await user.save();
    const populated = await User.findById(user._id).populate('role');
    res.send(populated);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Get all (chưa xóa mềm)
router.get('/', async function (req, res, next) {
  try {
    let result = await User.find({ isDeleted: false }).populate('role');
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Get by id
router.get('/:id', idParamRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await User.findOne({ isDeleted: false, _id: id }).populate(
      'role'
    );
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
router.post('/', createUserRules, handleValidation, async function (req, res, next) {
  try {
    let newUser = new User({
      username: req.body.username,
      password: req.body.password,
      email: req.body.email,
      fullName: req.body.fullName ?? '',
      avatarUrl: req.body.avatarUrl ?? 'https://i.sstatic.net/l60Hf.png',
      status: req.body.status ?? false,
      role: req.body.role,
      loginCount: req.body.loginCount ?? 0,
    });
    await newUser.save();
    const populated = await User.findById(newUser._id).populate('role');
    res.send(populated);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Update
router.put('/:id', idParamRules, updateUserRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedItem || updatedItem.isDeleted) {
      return res.status(404).send({ message: 'ID NOT FOUND' });
    }
    const populated = await User.findById(updatedItem._id).populate('role');
    res.send(populated);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Delete (soft delete)
router.delete('/:id', idParamRules, handleValidation, async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await User.findByIdAndUpdate(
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
