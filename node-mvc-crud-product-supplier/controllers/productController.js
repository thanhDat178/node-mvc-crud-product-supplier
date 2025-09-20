const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
  const products = await Product.find().populate('supplierId').sort({ createdAt: -1 });
  res.render('products/index', { products });
};

exports.newForm = async (req, res) => {
  const suppliers = await Supplier.find(); // để chọn supplier khi tạo product
  res.render('products/new', { suppliers });
};

exports.create = async (req, res) => {
  try {
    await Product.create(req.body);
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.redirect('/products');
  const suppliers = await Supplier.find();
  res.render('products/edit', { product, suppliers });
};

exports.update = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
exports.index = async (req, res) => {
  const products = await Product.find()
    .populate('supplierId') // populate để lấy thông tin supplier
    .sort({ createdAt: -1 });
  res.render('products/index', { products });
};
