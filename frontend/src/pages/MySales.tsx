import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MySales.css";

const MySales: React.FC = () => {
  return (
    <div className="sales-page">
      <Header title="My Sales" />
      <Footer />
    </div>
  );
};


export default MySales;