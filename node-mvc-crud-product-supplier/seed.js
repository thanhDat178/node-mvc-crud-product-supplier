require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to DB for seeding...');
    await Product.deleteMany({});
    await Supplier.deleteMany({});

    const s1 = await Supplier.create({ name: 'ABC Supply', address: 'Hanoi', phone: '012345678' });
    const s2 = await Supplier.create({ name: 'Best Supplier', address: 'HCM', phone: '098765432' });

    await Product.create({ name: 'Product A', price: 100, quantity: 10, supplierId: s1._id });
    await Product.create({ name: 'Product B', price: 200, quantity: 5, supplierId: s2._id });
    await Product.create({ name: 'Product C', price: 150, quantity: 20, supplierId: s1._id });

    console.log('Seeding done.');
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
