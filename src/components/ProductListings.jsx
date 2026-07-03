import React,{useState} from "react";
import ProductCard from "./ProductCard";
import SearchBox from "./SearchBox";
import Dropdown from "./Dropdown";
const sortOptions = ["Price: Low to High", "Price: High to Low", "Newest Arrivals","Popularity"]; 

export default function ProductListings({ products }) {

  const [searchText, setSearchText] = useState("");
  const [sortValue, setSortValue] = useState("Popularity");

  const handleInputChange = (inputSearch) => {
    setSearchText(inputSearch);
  };

  function handleSortChange(sortType) {
    setSortValue(sortType);
  } 
  

  let filteredAndSortedProducts = Array.isArray(products) ? products.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase()) ||
    product.description.toLowerCase().includes(searchText.toLowerCase())
  ) : [];
 
  switch (sortValue) {
    case "Price: Low to High":
      filteredAndSortedProducts.sort((a, b) => a.price - b.price);
      break;
    case "Price: High to Low":
      filteredAndSortedProducts.sort((a, b) => b.price - a.price);
      break;
    case "Newest Arrivals":
      filteredAndSortedProducts.sort((a, b) => b.dateAdded - a.dateAdded);
      break;
    case "Popularity":
      filteredAndSortedProducts.sort((a, b) => b.popularity - a.popularity);
      break;
    default:
      break;
  }

  return (
    <div className="product-listings-container">

      <div className="flex items-center gap-4 mb-6 px-4">

        <SearchBox label="Search" 
        placeholder="Search products..." value={searchText}
        handleSearch={(value) => {handleInputChange(value)}}/>  

        <Dropdown label="Sort by" options={sortOptions} 
        value={sortValue} handleSort={(value)=>{handleSortChange(value)}}/>  
      </div>

      <div className="product-listings-grid">
        {filteredAndSortedProducts.length > 0 ? (
          filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.productId} product={product} />
          ))
        ) : (
          <p className="product-listings-empty">No products found</p>
        )}
      </div>

    </div>
  );
}