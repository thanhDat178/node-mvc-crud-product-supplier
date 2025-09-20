const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.index = async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.render('suppliers/index', { suppliers });
};

exports.newForm = (req, res) => {
  res.render('suppliers/new');
};

exports.create = async (req, res) => {
  try {
    await Supplier.create(req.body);
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.editForm = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return res.redirect('/suppliers');
  res.render('suppliers/edit', { supplier });
};

exports.update = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.delete = async (req, res) => {
  // Optional: prevent delete if supplier has products
  const products = await Product.find({ supplierId: req.params.id }).limit(1);
  if (products.length > 0) {
    // You can choose to cascade delete or prevent
    return res.send('Cannot delete: supplier has products. Remove products first.');
  }
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
