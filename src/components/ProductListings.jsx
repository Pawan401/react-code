import React from "react";
import ProductCard from "./ProductCard";
import SearchBox from "./SearchBox";
import Dropdown from "./Dropdown";
export default function ProductListings({ products }) {
  let searchText = "";
   const handleInputChange = (event) => {
    searchText = event;
    console.log(searchText)
  } 
  const sortOptions = ["Price: Low to High", "Price: High to Low", "Newest Arrivals"];  
  return (
    <div className="product-listings-container">
      <div className="flex items-center gap-4 mb-6 px-4">
        <SearchBox label="Search" 
        placeholder="Search products..." value={searchText }
        handleSearch={(event) => {handleInputChange(event)}}/>
        <Dropdown label="Sort by" options={sortOptions} 
        selectedValue="Popularity" handleSort={() => {}}/>  
      </div>
      <div className="product-listings-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.productId} product={product} />
          ))
        ) : (
          <p className="product-listings-empty">No products found</p>
        )}
      </div>
    </div>
  );
}