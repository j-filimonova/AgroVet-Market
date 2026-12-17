import { useState } from "react";
import type { Product, ProductCategory } from "../types/Product";

interface ProductFormProps {
  onAddProduct: (product: Product) => void;
}

function ProductForm({ onAddProduct }: ProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<ProductCategory>("computers");
  const [inStock, setInStock] = useState(true);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const MAX_NAME_LENGTH = 50;

  const isNameValid = name.trim().length >= 3 && name.trim().length <= MAX_NAME_LENGTH;
  const priceNumber = Number(price);
  const isPriceValid = price !== "" && !isNaN(priceNumber) && priceNumber > 0;
  const isFormValid = isNameValid && isPriceValid;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length === 0) {
      setError("Название товара обязательно");
      return;
    }
    if (trimmedName.length < 3) {
      setError("Название должно содержать не менее 3 символов");
      return;
    }
    if (trimmedName.length > MAX_NAME_LENGTH) {
      setError(`Название не должно превышать ${MAX_NAME_LENGTH} символов`);
      return;
    }

    const priceValue = Number(price);
    if (price === "" || isNaN(priceValue) || priceValue <= 0) {
      setError("Цена должна быть больше 0");
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: trimmedName,
      price: priceValue,
      category,
      inStock,
      description: description.trim() || undefined,
    };

    onAddProduct(newProduct);

    setName("");
    setPrice("");
    setCategory("computers");
    setInStock(true);
    setDescription("");
    setError("");
  }

  function handleClear() {
    setName("");
    setPrice("");
    setCategory("computers");
    setInStock(true);
    setDescription("");
    setError("");
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="product-form__title">Добавить товар</h2>

      <div className="form-field">
        <label className="form-field__label" htmlFor="product-name">
          Название
        </label>
        <input
          id="product-name"
          type="text"
          className="form-field__input"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(event) => setName(event.target.value)}
          placeholder="Введите название товара"
        />
        <div className="form-field__counter">
          Символов: {name.length} / {MAX_NAME_LENGTH}
        </div>
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="product-price">
          Цена (₽)
        </label>
        <input
          id="product-price"
          type="number"
          className="form-field__input"
          value={price}
          min="0"
          step="1"
          onChange={(event) => setPrice(event.target.value)}
          placeholder="0"
        />
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="product-category">
          Категория
        </label>
        <select
          id="product-category"
          className="form-field__select"
          value={category}
          onChange={(event) =>
            setCategory(event.target.value as ProductCategory)
          }
        >
          <option value="computers">Компьютеры</option>
          <option value="phones">Смартфоны</option>
          <option value="accessories">Аксессуары</option>
        </select>
      </div>

      <div className="form-field form-field--checkbox">
        <label className="form-field__checkbox-label">
          <input
            type="checkbox"
            className="form-field__checkbox"
            checked={inStock}
            onChange={(event) => setInStock(event.target.checked)}
          />
          <span>В наличии</span>
        </label>
      </div>

      <div className="form-field">
        <label className="form-field__label" htmlFor="product-description">
          Описание (необязательно)
        </label>
        <textarea
          id="product-description"
          className="form-field__textarea"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Краткое описание товара"
          rows={3}
        />
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn--add"
          disabled={!isFormValid}
        >
          Добавить товар
        </button>
        <button
          type="button"
          className="btn btn--clear"
          onClick={handleClear}
        >
          Очистить форму
        </button>
      </div>
    </form>
  );
}

export default ProductForm;