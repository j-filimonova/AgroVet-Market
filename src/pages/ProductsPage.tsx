import { useMemo, useState } from "react";
import { useProducts } from "../context/ProductsContext";
import ProductList from "../components/ProductList";

type CatalogSection = "products" | "services";

export default function ProductsPage() {
  const { products, loading, removeProduct, toggleAvailability } = useProducts();
  const [section, setSection] = useState<CatalogSection>("products");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [stock, setStock] = useState("all");

  // Услуги определяются по категории, остальные позиции относятся к товарам.
  const isService = (categoryName: string) =>
    categoryName.toLocaleLowerCase("ru").includes("услуг");

  const sectionItems = useMemo(
    () => products.filter((item) =>
      section === "services" ? isService(item.category) : !isService(item.category)
    ),
    [products, section]
  );

  const visible = useMemo(
    () =>
      sectionItems.filter(
        (item) =>
          (category === "all" || item.category === category) &&
          (stock === "all" ||
            (stock === "available" ? item.inStock : !item.inStock)) &&
          `${item.name} ${item.description || ""}`
            .toLocaleLowerCase("ru")
            .includes(search.toLocaleLowerCase("ru"))
      ),
    [sectionItems, category, stock, search]
  );

  const categories = [...new Set(sectionItems.map((item) => item.category))];

  function changeSection(next: CatalogSection) {
    setSection(next);
    setCategory("all");
    setStock("all");
    setSearch("");
  }

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">AGROVET MARKET</span>
          <h2>Каталог</h2>
          <p>Выберите товары или ветеринарные услуги</p>
        </div>
        <span className="count">{visible.length} позиций</span>
      </div>

      <div className="catalog-tabs" role="tablist" aria-label="Раздел каталога">
        <button
          type="button"
          role="tab"
          aria-selected={section === "products"}
          className={section === "products" ? "catalog-tab active" : "catalog-tab"}
          onClick={() => changeSection("products")}
        >
          Товары <span>{products.filter((item) => !isService(item.category)).length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={section === "services"}
          className={section === "services" ? "catalog-tab active" : "catalog-tab"}
          onClick={() => changeSection("services")}
        >
          Ветеринарные услуги <span>{products.filter((item) => isService(item.category)).length}</span>
        </button>
      </div>

      <div className="filters">
        <input
          placeholder={section === "products" ? "Поиск товаров" : "Поиск услуг"}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">Все категории</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={stock} onChange={(event) => setStock(event.target.value)}>
          <option value="all">Любое наличие</option>
          <option value="available">В наличии</option>
          <option value="unavailable">Нет в наличии</option>
        </select>
      </div>

      {loading ? (
        <p className="empty">Загрузка каталога…</p>
      ) : visible.length ? (
        <ProductList
          products={visible}
          onRemove={removeProduct}
          onToggleAvailability={toggleAvailability}
        />
      ) : (
        <p className="empty">
          {section === "products"
            ? "В этом разделе пока нет товаров."
            : "В этом разделе пока нет ветеринарных услуг."}
        </p>
      )}
    </section>
  );
}
