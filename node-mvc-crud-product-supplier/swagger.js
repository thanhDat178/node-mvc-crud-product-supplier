// swagger.js
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CRUD API - Products & Suppliers",
      version: "1.0.0",
      description: "API docs cho ứng dụng quản lý Sản phẩm và Nhà cung cấp",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"], // chỉ định nơi chứa annotation
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app, port) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📖 Swagger docs available at http://localhost:${port}/api-docs`);
}

module.exports = swaggerDocs;
