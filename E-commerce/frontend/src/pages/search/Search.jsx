import React from "react";
import { useState } from "react";
import productsData from "../../data/products.json";
import ProductCards from "../shop/ProductCards";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  const handleSearch = () => {
    const Query = searchQuery.toLowerCase();

    const filtered = productsData.filter(
      (product) =>
        product.name.toLowerCase().includes(Query) ||
        product.description.toLowerCase().includes(Query)
    );
    setFilteredProducts(filtered);
  };
  return (
    <>
      <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">search page</h2>
        <p className="section__subheader">
          Browse a diverse range of categories, from chic dresses to versatile
          accessories. Elevate your style today!
        </p>
      </section>
      <section className="section__container">
       <div className="w-full mb-12 flex flex-col md:flex-row items-center justify-center gap-4">
         <input type="text"
        className="search-bar w-full max-w-4xl p-2 bor rounded"
        value={searchQuery}
        onChange={(e)=> setSearchQuery(e.target.value)}
        placeholder="Search for products..." />

        <button 
        onClick={handleSearch}
        className="search-button w-full md:w-auto py-2 px-8 bg-primary text-white rounded">
            Search
        </button>
       </div>

       <ProductCards products={filteredProducts} />
      </section>
    </>
  );
};

export default Search;
