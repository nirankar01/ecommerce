const port = 4000;
//  IP address (152.58.97.34)
const express = require("express");
const path = require("path");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json()); //request pass automatically through json formate
app.use(cors()); // connect frontend to backend

//database connection to mongodb
const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://goluwebsite:5310same@cluster0.6dftaym.mongodb.net/ecommerse"
    );
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

connectDB();

//api creation

app.get("/", (req, res) => {
  res.send("Express api is running!");
});

//Image Storage Engine
const storage = multer.diskStorage({
  destination: "./upload/images", //tells multer where to upload the file (file store in mongodb)
  filename: (req, file, cb) => {
    // how to give name the uploaded file
    return cb(
      null,
      `${file.filename}_${Date.now()}${path.extname(file.originalname)}`
    );
  },
});
const upload = multer({ storage: storage });

//Creating upload endpoint for images
app.use("/images", express.static("upload/images"));
app.post("/upload", upload.single("product"), (req, res) => {
  res.json({
    success: 1,
    message: "Image uploaded successfully",
    image_url: `http://localhost:${port}/images/${req.file.filename}`,
  });
});

//schema for product
const productSchema = mongoose.Schema({
  id: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  new_price: {
    type: Number,
    required: true,
  },
  old_price: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  available: {
    type: Boolean,
    default: true,
  },
});
const Product = mongoose.model("product", productSchema);

//creating add product API
let id = 1;
app.post("/addproduct", async (req, res) => {
  let products = await Product.find({});
  //when at least one product exist
  if (products.length > 0) {
    let last_product_array = products.slice(-1);//find last product
    let last_product = last_product_array[0]; //get only one item in array
    id = last_product.id + 1;  //add 1 to previous id of item
  }
//after adding id create product
  const { name, image, category, new_price, old_price } = req.body;
  const product = new Product({
    id,
    name,
    image,
    category,
    new_price,
    old_price,
  });
  // console.log(product);
  res.json({  //send response through API
    success: true,
    name: req.body.name,
    product: product,
  });
  await product.save();//save data to database (product)
});

//create remove product API
app.post("/removeproduct", async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  console.log("Product is Removed");
  res.json({
    success: 1,
    message: "Removed Product Successfully",
  });
});
//creating API for find all products
app.get("/allproduct", async (req, res) => { //by using get method
  const allproduct = await Product.find({}); //find all product which create post method
  // console.log("All products are:", allproduct);
  res.send(allproduct); //response send to fronted
});

//Shema creating for user model
const user = mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  cartData: {
    type: Object,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", user);

// creating user register api
app.post("/signup", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user) {
    return res.status(404).json({
      success: false,
      message: "User Already Register",
    });
  }
  let cart = {};
  //provide empty card data
  for (let i = 0; i < 300; i++) {
    cart[i] = 0;
  }
  //creating new user
  const { name, email, password } = req.body;
  const NewUser = new User({
    name,
    email,
    password,
    cartData: cart,
  });
  await NewUser.save(); //save data into database

  const data = {
    user: {
      id: NewUser.id,
    },
  };
  const token = jwt.sign(data, "secret_ecom");
  return res.json({
    success: true,
    token,
  });
});

//creating user login api
app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  console.log(req.body);
  if (user) {
    const compare = req.body.password === user.password;
    const data = {
      user: {
        id: user.id,
      },
    };
    if (compare) {
      const token = jwt.sign(data, "secret_ecom");
      return res.json({
        success: true,
        message: "Login Successfully",
        token,
      });
    } else {
      return res.json({
        success: false,
        message: "Incorrect Password",
      });
    }
  } else {
    return res.json({
      success: false,
      message: "Incorrect Email",
    });
  }
});

//creating new collection API
app.get("/newcollection", async (req, res) => {
  let product = await Product.find({});
  let newCollection = product.slice(1).slice(-8);
  console.log("NewCollection fetched");
  res.send(newCollection);
});

//API for popular in women
app.get("/womenpopular", async (req, res) => {
  const womenproduct = await Product.find({ category: "women" });
  let popular_in_women = womenproduct.slice(0, 4);
  res.send(popular_in_women);
});

//creating middleware to fetch user
const fetchUser = async (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) {
    res.status(404).send({
      error: "Please authenticate using valid token",
    });
  } else {
    try {
      const data = jwt.verify(token, "secret_ecom");
      req.user = data.user;
      next();
    } catch (error) {
      res.status(401).send({
        errors: "please authenticate using a valid token",
      });
    }
  }
};

//add to cart API
app.post("/addtocart", fetchUser, async (req, res) => {
  // console.log(req.body,req.user);
  let userData = await User.findOne({ _id: req.user.id });
  userData.cartData[req.body.itemId] += 1;
  await User.findOneAndUpdate(
    { _id: req.user.id },
    { cartData: userData.cartData }
  );
  res.send("Added");
});
//creating endpoint to remove product from cartdata
app.post("/removefromcart", fetchUser, async (req, res) => {
  console.log("removed", req.body.itemId);
  let userData = await User.findOne({ _id: req.user.id });
  if (userData.cartData[req.body.itemId] > 0) 
    userData.cartData[req.body.itemId] -= 1;
    await User.findOneAndUpdate(
      { _id: req.user.id },
      { cartData: userData.cartData }
    );
    res.send("Removed");
});
//create API to get cart data
app.post('/getcart',fetchUser,async(req,res)=>{
  console.log("GetCart")
  let userData = await User.findOne({_id:req.user.id})
  res.json(userData.cartData)
})

app.listen(port, (error) => {
  if (!error) {
    console.log("Server running at port number :", port);
  } else {
    console.log("server error:", error);
  }
});
