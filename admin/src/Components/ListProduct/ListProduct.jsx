import React, { useState, useEffect } from "react";
import "./ListProduct.css";
import cross_icon from "../../Assets/cross_icon.png";
const ListProduct = () => {
  const [allproducts, setAllProducts] = useState([]);

  const fetchInfo = async () => {
    await fetch("http://localhost:4000/allproduct")
      .then((res) => res.json())
      .then((data) => setAllProducts(data));
  };
  useEffect(() => {
    fetchInfo();
  }, []);

  const deleteData = async (id) => {
    await fetch("http://localhost:4000/removeproduct", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id }),
    })
      .then((res) => res.json())
      .then((data) => {
        data ? alert("Not Delete successfully") : alert("Delete successfully");
      });
    await fetchInfo();
  };

  return (
    <div className="list-product">
      <h1>All Products</h1>
      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allproducts.map((product, index) => {
          return (
            <div key={index} className="listproducts">
              <img className="product-icon" src={product.image} alt="error" />
              <p>{product.name}</p>
              <p>${product.old_price}</p>
              <p>${product.new_price}</p>
              <p>{product.category}</p>
              <img
                onClick={() => {
                  deleteData(product.id);
                }}
                className="product-rmicon"
                src={cross_icon}
                alt="error"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ListProduct;
