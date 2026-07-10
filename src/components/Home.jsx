import PageHeading from "./PageHeading";
import ProductListings from "./ProductListings";
import apiClient from "../api/apiClient";
import { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";

export default function Home() {
  const products= useLoaderData();
  return (
    <div className="max-w-[1152px] mx-auto px-6 py-8">
      <PageHeading title="Explore Eazy Stickers!">
        Add a touch of creativity to your space with our wide range of fun and
        unique stickers. Perfect for any occasion!
      </PageHeading>
      <ProductListings products={products} />
    </div>
  );
}

export async function productsLoader() {

  try {
      const response = await apiClient.get("http://localhost:9091/api/v1/products"); // Axios GET Request
     // console.log("Fetched products:", response.data); // Log the fetched data for debugging
      return response.data; // Return the fetched products
    } catch (error) { 
      throw new Response(error.message || "Failed to fetch products", { status: error.status || 500 }); // Throw an error response for the loader
       } 
}
