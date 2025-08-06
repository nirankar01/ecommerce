import React, { useState } from "react";
import "./CSS/LoginSignup.css";
import Footer from "../Footer/Footer";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formdata, setformdata] = useState({
    username: "",
    email: "",
    password: "",
  });
  const changehandler = (e) => {
    setformdata({ ...formdata, [e.target.name]: e.target.value });
  };

  //login function
  const login = async () => {
    let responseData;
    await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: {
        Accept: "application/form-data",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formdata),
    })
      .then((res) => res.json())
      .then((data) => {
        responseData = data;
      });
    if (responseData.success) {
      localStorage.setItem("auth-token", responseData.token); //add authtenication
      window.location.replace("/"); //after login move to home page
    } else {
      alert(responseData.error || "Login Failed");
    }
  };

  //signup function
  const signup = async () => {
    let responseData;
    await fetch("http://localhost:4000/signup", {
      method: "POST",
      headers: {
        Accept: "application/form-data",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formdata),
    })
      .then((res) => res.json())
      .then((data) => {
        responseData = data;
      });
    if (responseData && responseData.token) {
      localStorage.setItem("auth-token", responseData.token); //add authtenication token in localstorage
      window.location.replace("/"); //after login move to home page
    } else {
      alert(responseData.error || "Existing user found in same email id");
    }
  };
  return (
    <div>
      <div className="loginsignup">
        <div className="loginsignup-container">
          <h1>{state}</h1>
          <div className="loginsignup-fields">
            {state === "Sign Up" ? (
              <input
                onChange={(e) => {
                  changehandler(e);
                }}
                value={formdata.username}
                name="username"
                type="text"
                placeholder="Your Name"
              />
            ) : (
              <></>
            )}
            <input
              type="text"
              onChange={(e) => {
                changehandler(e);
              }}
              value={formdata.email}
              name="email"
              placeholder="Email Address"
            />
            <input
              type="password"
              onChange={(e) => {
                changehandler(e);
              }}
              value={formdata.password}
              name="password"
              placeholder="password"
            />
          </div>
          <button
            onClick={() => {
              state === "Login" ? login() : signup();
            }}
          >
            Continue
          </button>
          {state === "Login" ? (
            <></>
          ) : (
            <p className="loginsignup-login">
              Already have an account ?{" "}
              <span onClick={() => setState("Login")}>Login Sign Up</span>
            </p>
          )}
          {state === "Sign up" ? (
            <></>
          ) : (
            <p className="loginsignup-login">
              Create an account ?{" "}
              <span onClick={() => setState("Sign Up")}>Click here</span>
            </p>
          )}
          <div className="loginsignup-agree">
            <input type="checkbox" name="" id="box" />
            <p>By continuing, I agree to the term of use & privacy policy </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
