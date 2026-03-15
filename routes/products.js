var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products')
const { default: slugify } = require('slugify');

// Read all (không cần truy vấn)
router.get('/', async function (req, res, next) {
  let result = await productModel
    .find({ isDeleted: false })
    .populate('category');
  res.send(result);
});

// Read by id
router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await productModel
      .findOne({ isDeleted: false, _id: id })
      .populate('category');
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

// Create
router.post('/', async function (req, res, next) {
  try {
    const title = req.body.title;
    const slug =
      req.body.slug ||
      slugify(title || "", {
        replacement: '-',
        remove: undefined,
        lower: true,
        strict: false,
      });

    let newProduct = new productModel({
      title: title,
      slug: slug,
      price: req.body.price,
      description: req.body.description,
      images: req.body.images,
      category: req.body.category,
    });

    await newProduct.save();
    const populated = await productModel
      .findById(newProduct._id)
      .populate('category');
    res.send(populated);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Update
router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    const update = { ...req.body };

    if (!update.slug && update.title) {
      update.slug = slugify(update.title, {
        replacement: '-',
        remove: undefined,
        lower: true,
        strict: false,
      });
    }

    let updatedItem = await productModel.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem || updatedItem.isDeleted) {
      return res.status(404).send({ message: "ID NOT FOUND" });
    }

    const populated = await productModel
      .findById(updatedItem._id)
      .populate('category');
    res.send(populated);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// Delete (soft delete)
router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await productModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).send({ message: "ID NOT FOUND" });
    }
    res.send(updatedItem);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
