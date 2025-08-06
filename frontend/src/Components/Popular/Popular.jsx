import React, { useState, useEffect } from "react";
import "./Popular.css";
// import data_product from "../asserts/data";
import Item from "../Items/Item";

const Popular = () => {
  const [women, setwomen] = useState([]);
  useEffect(() => {
    fetch("http://localhost:4000/womenpopular") 
      .then((res) => res.json())
      .then((data) => setwomen(data));
  }, []);
  return (
    <div className="popular">
      <h1>POPULAR IN WOMEN</h1>
      <hr />
      <div className="popular-item">
        {women.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Popular;
