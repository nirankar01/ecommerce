import React, { createContext, useState, useEffect } from "react";

// create the context with value null
const ShopContext = createContext(null);

// function to provide zero value for every index of count variable
const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < 300 + 1; index++) {
    cart[index] = 0;
  } 
  return cart; //return all cart of value is 0.
};

const ShopContextProvider = (props) => {
  const [all_product, setAll_product] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());

  useEffect(()=>{
 fetch("http://localhost:4000/getcart",{
  method:'POST',
   headers: {
   Accept: "application/form-data",
   "auth-token": `${localStorage.getItem("auth-token")}`,
   "Content-Type": "application/json",
 },
 body:"",
 }).then((res)=>res.json())
 .then((data)=>setCartItems(data))
  },[])

  useEffect(() => {
    fetch("http://localhost:4000/allproduct") //fetch allproduct data through API
      .then((res) => res.json())//send these data into json fromate
      .then((data) => {
        // console.log("Fetched products:", data);
        setAll_product(data);//set AllProduct
      });
  }, []);

  const addToCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    if (localStorage.getItem("auth-token")) {
      //when user is login then add the user cart
      await fetch("http://localhost:4000/addtocart", {
        method: "POST",
        headers: {
          Accept: "application/form-data",
          "auth-token": `${localStorage.getItem("auth-token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ "itemId": itemId }), //add itemid into body
      })
        .then((res) => res.json())
        .then((data) => console.log(data));
    }
  };

  const removeToCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    if (localStorage.getItem("auth-token")) {
      await fetch("http://localhost:4000/removefromcart", {
        method: "POST",
        headers: {
          Accept: "application/form-data",
          "auth-token": `${localStorage.getItem("auth-token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ "itemId": itemId }), //add itemid into body
      }) 
        .then((res) => res.json())
        .then((data) => console.log(data));
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const totalCartItem = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItem += cartItems[item];
      }
    }
    return totalItem;
  };

  //pass all item in contextvalue variable
  const contextvalue = {
    getTotalCartAmount,
    totalCartItem,
    all_product, 
    cartItems,
    addToCart,
    removeToCart,
  };
  return (
    // pass value and wrap into the shopContext.Provider
    <ShopContext.Provider value={contextvalue}>
      {props.children}
    </ShopContext.Provider> //Any child is access
    // <></> 
  );
};
export default ShopContextProvider;
export { ShopContext };
