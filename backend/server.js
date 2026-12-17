import express from "express";
import productsRouter from "./routes/products.routes.js";

const app = express();
const PORT = 3000;

// Обработка JSON в теле запроса
app.use(express.json());

// Корневой маршрут
app.get("/", (req, res) => {
  res.send("Product Catalog API");
});

// Подключение маршрутов товаров
app.use("/api/products", productsRouter);

// Обработка неизвестных API-маршрутов
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});