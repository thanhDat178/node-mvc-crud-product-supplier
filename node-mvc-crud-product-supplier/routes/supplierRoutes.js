const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Supplier:
 *       type: object
 *       required:
 *         - name
 *         - address
 *         - phone
 *       properties:
 *         id:
 *           type: string
 *           description: ID tự sinh trong MongoDB
 *         name:
 *           type: string
 *           description: Tên nhà cung cấp
 *         address:
 *           type: string
 *           description: Địa chỉ
 *         phone:
 *           type: string
 *           description: Số điện thoại
 */

/**
 * @swagger
 * tags:
 *   name: Suppliers
 *   description: API quản lý nhà cung cấp
 */

/**
 * @swagger
 * /suppliers:
 *   get:
 *     summary: Lấy danh sách tất cả suppliers
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Danh sách suppliers
 */
router.get('/', supplierController.index);

/**
 * @swagger
 * /suppliers/new:
 *   get:
 *     summary: Form thêm supplier (trả về trang HTML)
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Trang thêm supplier
 */
router.get('/new', supplierController.newForm);

/**
 * @swagger
 * /suppliers:
 *   post:
 *     summary: Thêm mới supplier
 *     tags: [Suppliers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Supplier'
 *     responses:
 *       201:
 *         description: Supplier đã được thêm thành công
 */
router.post('/', supplierController.create);

/**
 * @swagger
 * /suppliers/{id}/edit:
 *   get:
 *     summary: Form chỉnh sửa supplier (HTML)
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID supplier
 *     responses:
 *       200:
 *         description: Trang edit supplier
 */
router.get('/:id/edit', supplierController.editForm);

/**
 * @swagger
 * /suppliers/{id}:
 *   put:
 *     summary: Cập nhật thông tin supplier
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID supplier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Supplier'
 *     responses:
 *       200:
 *         description: Supplier đã được cập nhật
 */
router.put('/:id', supplierController.update);

/**
 * @swagger
 * /suppliers/{id}:
 *   delete:
 *     summary: Xóa supplier theo ID
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID supplier
 *     responses:
 *       200:
 *         description: Supplier đã bị xóa
 */
router.delete('/:id', supplierController.delete);

module.exports = router;
