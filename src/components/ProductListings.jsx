import React,{useState,useMemo} from "react";
import ProductCard from "./ProductCard";
import SearchBox from "./SearchBox";
import Dropdown from "./Dropdown";
const sortOptions = ["Price: Low to High", "Price: High to Low", "Newest Arrivals","Popularity"]; 

export default function ProductListings({ products }) {

  const [searchText, setSearchText] = useState("");
  const [sortValue, setSortValue] = useState("Popularity");
  const filteredAndSortedProducts = useMemo(() => {
    if(!Array.isArray(products)){
      return [];
    }
   let  filteredAndSortedProducts=  products.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase()) ||
    product.description.toLowerCase().includes(searchText.toLowerCase())
);
return filteredAndSortedProducts.slice().sort((a, b) => {
  switch (sortValue) {
    case "Price: Low to High":
      return a.price - b.price;
    case "Price: High to Low":
      return b.price - a.price;
    case "Newest Arrivals":
      return b.dateAdded - a.dateAdded;
    case "Popularity":
      return b.popularity - a.popularity;
    default:
      return 0;
  }
});
  }, [products, searchText, sortValue]);

  const handleInputChange = (inputSearch) => {
    setSearchText(inputSearch);
  };

  function handleSortChange(sortType) {
    setSortValue(sortType);
  } 

  return (
    <div className="product-listings-container">

      <div className="flex items-center gap-4 mb-6 px-4">

        <SearchBox label="Search" 
        placeholder="Search products..." value={searchText}
        handleSearch={(value) => {handleInputChange(value)}}/>  

        <Dropdown label="Sort by" options={sortOptions} 
        selectedValue={sortValue} handleSort={(value)=>{handleSortChange(value)}}/>  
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