import { Router } from "express";
import { products } from "../data/products.js";

const router = Router();

const VALID_CATEGORIES = ["computers", "phones", "accessories"];

function getNextId() {
  if (products.length === 0) return 1;
  return Math.max(...products.map(p => p.id)) + 1;
}

// GET /api/products — все товары с фильтрацией
router.get("/", (req, res) => {
  let result = [...products];

  const category = req.query.category;
  if (category !== undefined) {
    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: `Недопустимая категория. Допустимые: ${VALID_CATEGORIES.join(", ")}`
      });
    }
    result = result.filter(p => p.category === category);
  }

  const inStock = req.query.inStock;
  if (inStock !== undefined) {
    if (inStock !== "true" && inStock !== "false") {
      return res.status(400).json({
        error: "Параметр inStock должен быть 'true' или 'false'"
      });
    }
    const inStockBool = inStock === "true";
    result = result.filter(p => p.inStock === inStockBool);
  }

  res.status(200).json(result);
});

// GET /api/products/stats — статистика (доп. задание)
router.get("/stats", (req, res) => {
  const total = products.length;
  const available = products.filter(p => p.inStock).length;
  const unavailable = total - available;
  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  res.status(200).json({ total, available, unavailable, totalPrice });
});

// GET /api/products/:id — один товар
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный идентификатор" });
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  res.status(200).json(product);
});

// POST /api/products — создание товара
router.post("/", (req, res) => {
  const { name, price, category, inStock } = req.body;

  const trimmedName = typeof name === "string" ? name.trim() : "";

  if (trimmedName.length < 3) {
    return res.status(400).json({
      error: "Название должно содержать не менее 3 символов"
    });
  }

  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({
      error: "Цена должна быть числом больше 0"
    });
  }

  if (!VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({
      error: `Недопустимая категория. Допустимые: ${VALID_CATEGORIES.join(", ")}`
    });
  }

  if (typeof inStock !== "boolean") {
    return res.status(400).json({
      error: "Поле inStock должно быть логическим значением"
    });
  }

  const newProduct = {
    id: getNextId(),
    name: trimmedName,
    price,
    category,
    inStock
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// PATCH /api/products/:id — частичное изменение
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный идентификатор" });
  }

  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  const { price, inStock } = req.body;
  const bodyKeys = Object.keys(req.body);

  if (bodyKeys.length === 0) {
    return res.status(400).json({ error: "Тело запроса пустое" });
  }

  const allowedKeys = ["price", "inStock"];
  const invalidKeys = bodyKeys.filter(k => !allowedKeys.includes(k));

  if (invalidKeys.length > 0) {
    return res.status(400).json({
      error: `Недопустимые поля: ${invalidKeys.join(", ")}. Разрешены: ${allowedKeys.join(", ")}`
    });
  }

  if (price !== undefined) {
    if (typeof price !== "number" || price <= 0) {
      return res.status(400).json({
        error: "Цена должна быть числом больше 0"
      });
    }
    products[productIndex].price = price;
  }

  if (inStock !== undefined) {
    if (typeof inStock !== "boolean") {
      return res.status(400).json({
        error: "Поле inStock должно быть логическим значением"
      });
    }
    products[productIndex].inStock = inStock;
  }

  res.status(200).json(products[productIndex]);
});

// DELETE /api/products/:id — удаление
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный идентификатор" });
  }

  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  products.splice(productIndex, 1);

  res.status(204).send();
});

export default router;