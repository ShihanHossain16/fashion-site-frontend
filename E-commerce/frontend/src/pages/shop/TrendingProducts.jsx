import React, { useState } from 'react'
import ProductCards from './ProductCards'

import products from '../../data/products.json'

const TrendingProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState(8);
  const loadMoreProducts = () => {
    setVisibleProducts(prevCount => prevCount + 4);
  }


  return (
    <div className='section__container product__container'>
        <h2 className='section__header'>Trending Products</h2>
        <p className="section__subheader mb-12">
            Discover the hottes picks: Elevets your style with our curated collection of trending women's fashsion prodcuts.
        </p>

        {/* product cards  */}
        <div className="mt-12">

        <ProductCards products={products.slice(0, 8)} />
        </div>

        {/* load more button  */}

        <div className="product__btn">
          {
            visibleProducts < products.length && (
              <button className='btn' onClick={loadMoreProducts}>
                Load More
              </button>
            ) 
          }
        </div>
    </div>
  )
}

export default TrendingProducts