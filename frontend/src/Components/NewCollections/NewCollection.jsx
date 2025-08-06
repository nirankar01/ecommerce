import React, { useState, useEffect } from "react";
import "./NewCollection.css";
// import new_collection from "../asserts/new_collections";
import Item from "../Items/Item";

const NewCollection = () => {
  const [newcollection, setNewcollection] = useState([]);

  //set newcollection by fetch newcollection API
  useEffect(() => {
    fetch("http://localhost:4000/newcollection")
      .then((res) => res.json())
      .then((data) => setNewcollection(data));
  }, []);

  return (
    <div className="new-collection">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collection">
        {newcollection.map((item, i) => {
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

export default NewCollection;
