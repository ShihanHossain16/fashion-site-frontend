import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import ProductCards from "../shop/ProductCards";

import products from "../../data/products.json";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const filtered = products.filter(
      (product) => product.category.toLowerCase() === categoryName.toLowerCase()
    );
    setFilteredProducts(filtered);
  }, [categoryName]);

  useEffect(()=>{
    window.scrollTo(0, 0);
  })

  return (
    <>
      <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">{categoryName}</h2>
        <p className="section__subheader">
          Browse a diverse range of categories, from chic dresses to versatile
          accessories. Elevate your style today!
        </p>

      </section>
        {/* <div className="product__grid mt-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product__card">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            ))
          ) : (
            <p>No products found in this category.</p>
            // 2.45.53
          )}
        </div> */}

      <div className="section__container">
        <ProductCards products={filteredProducts}/>
      </div>
    </>
  );
};

export default CategoryPage;
