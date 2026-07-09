import Header from "./components/Header";
import ClassHeader from "./components/ClassHeader";
import Footer from "./components/footer/Footer";
import React from "react";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Outlet/>
      <Footer />
    </>
  );
}

export default App;