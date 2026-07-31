const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const Product = require("./models/Products");
const Cart = require("./models/Cart");
const Order = require("./models/Order");
const Contact = require("./models/Contact");
const User = require("./models/User");
const Wishlist = require("./models/Wishlist");
const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/petshop")
  .then(() => console.log("MongoDB connected successfully! ✅"))
  .catch(err => console.log("MongoDB connection error: ❌", err));

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get ("/all-data", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

app.get("/pets", async (req, res) => {
  try {
    const pets = await Product.find({ type: "pet" });
    res.json(pets);
  } catch (err) {
    res.status(500).json({ error: "Error fetching pets" });
  }
});

app.get("/add-pets", async (req, res) => {
  try {
    const petsList = [
      {
        name: "Golden Retriever",
        price: 10000,
        image: "https://thehappypuppysite.com/wp-content/uploads/2017/12/golden2-1.jpg",
        type: "pet"
      },
      {
        name: "Persian Cat",
        price: 8000,
        image: "https://wallpapers.com/images/hd/persian-cat-pictures-mctm1c9oh4g1cp48.jpg",
        type: "pet"
      },
      {
        name: "Labrador",
        price: 12000,
        image: "https://i.pinimg.com/originals/99/f9/ed/99f9ede31328c8484e9e252d08811535.jpg",
        type: "pet"
      },
      {
        name: "Pug",
        price: 9000,
        image: "https://i.pinimg.com/736x/d9/44/cd/d944cd8b0a9376a0b5d35e75323eadb6.jpg",
        type: "pet"
      },
      {
        name: "Husky",
        price: 15000,
        image: "https://thehappypuppysite.com/wp-content/uploads/2017/12/siberian6.jpg",
        type: "pet"
      },
      {
        name: "German Shepherd",
        price: 14000,
        image: "https://germanshepherdpuppiesnc.com/wp-content/uploads/2024/03/sable-german-shepherd-puppy.jpg",
        type: "pet"
      },
      {
        name: "Parrot",
        price: 3000,
        image: "https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?cs=srgb&dl=pexels-roshan-kamath-793618-1661179.jpg&fm=jpg",
        type: "pet"
      },
      {
        name: "Love Birds",
        price: 2500,
        image: "https://www.qualitybirdsonline.com/upload/products/main/SolomonIslandEclectus.jpg",
        type: "pet"
      },
      {
        name: "Rabbit",
        price: 2000,
        image: "https://wallpapers.com/images/hd/rabbit-pictures-6lbfox26dpmrx5hs.jpg",
        type: "pet"
      },
      {
        name: "Hamster",
        price: 1500,
        image: "https://i.pinimg.com/474x/84/43/bb/8443bb4c47f6f447ed14e64876a187d0.jpg",
        type: "pet"
      },

      // EXTRA 10 (to make 20)

      {
        name: "Beagle",
        price: 11000,
        image: "https://i.etsystatic.com/43503263/r/il/f88a0d/5791761242/il_fullxfull.5791761242_bu8e.jpg",
        type: "pet"
      },
      {
        name: "Siamese Cat",
        price: 9000,
        image: "https://wallpapers.com/images/hd/elegant-chocolate-point-siamese-cat-pfp-iknqdchkhqb8ac75.jpg",
        type: "pet"
      },
      {
        name: "Bulldog",
        price: 13000,
        image: "https://cdn.pixabay.com/photo/2023/01/24/13/55/dog-7741103_1280.jpg",
        type: "pet"
      },
      {
        name: "Rottweiler",
        price: 16000,
        image: "https://www.pawmaw.com/pawmaw/img/blog-img/1653063899-rottweiler-training.jpg",
        type: "pet"
      },
      {
        name: "Cockatiel",
        price: 3500,
        image: "https://cdn.pixabay.com/photo/2023/02/19/12/59/bird-7800045_1280.jpg",
        type: "pet"
      },
      {
        name: "Macaw",
        price: 20000,
        image: "https://i.pinimg.com/originals/d1/8c/98/d18c98685a0961c04b4d89b009fe4d45.jpg",
        type: "pet"
      },
      {
        name: "Guinea Pig",
        price: 1800,
        image: "https://cdn.pixabay.com/photo/2018/03/13/18/49/mammal-3223359_1280.jpg",
        type: "pet"
      },
      {
        name: "Ferret",
        price: 5000,
        image: "https://i.pinimg.com/736x/67/9f/1d/679f1d73e2f6a36ae77fae5f735e5154.jpg",
        type: "pet"
      },
      {
        name: "Turtle",
        price: 2500,
        image: "https://turtlean.com/wp-content/uploads/2024/10/spotted_Turtles_make_excellent_pets_due_to_th_0-1.jpg",
        type: "pet"
      },
      {
        name: "Fish",
        price: 500,
        image: "https://sarahscoop.com/wp-content/uploads/2022/06/gold-fish-576x768.jpg",
        type: "pet"
      }
    ];

    // ✅ INSERT WITHOUT DELETING OLD DATA
    await Product.insertMany(petsList);

    res.send("✅ 20 Pets Added Successfully!");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding pets ❌");
  }
});

app.get("/products", async (req, res) => {
try{
  const products = await Product.find({ type: "product" });
  res.json(products);
} catch (err) {
  res.status(500).json({ error: "Error fetching products" });
}
});

app.get("/add-products", async (req, res) => {
  try {
    await Product.deleteMany({ type: "product" });
    const productsList = [
      { name: "Dog Food (Premium)", price: 850, image: "https://media.istockphoto.com/id/539071535/photo/bowl-of-dog-food.webp?a=1&b=1&s=612x612&w=0&k=20&c=YQ57eyiNCZhB52CdwPjkYKI3QLHjBBqRk3NTjTNvm7Y=", type: "product" },
      { name: "Cat Litter Box", price: 1200, image: "https://m.media-amazon.com/images/I/41UTf+f2AtL.jpg", type: "product" },
      { name: "Bird Cage (Large)", price: 2500, image: "https://images-na.ssl-images-amazon.com/images/I/51G8uMG0CgL.jpg", type: "product" },
      { name: "Aquarium Filter", price: 1800, image: "https://images-cdn.ubuy.co.in/66e477bd6daa5d0d7e59306b-aquarium-filter-u-v-for-20-75-gallon.jpg", type: "product" },
      { name: "Pet Shampoo", price: 450, image: "https://i.etsystatic.com/13673219/r/il/53a266/2671388479/il_800x800.2671388479_ewxq.jpg", type: "product" },
      { name: "Dog Leash (Leather)", price: 600, image: "https://image.chewy.com/is/image/catalog/116583_MAIN._AC_SS300_V1497359603_.jpg", type: "product" },
      { name: "Cozy Cat Bed", price: 1500, image: "https://cdn.shopify.com/s/files/1/0263/2803/9476/products/product-image-1141637121_436e8bbe-6653-43f1-bf3d-a9a6a2f202d1_500x@2x.progressive.jpg?v=1581629413", type: "product" },
      { name: "Pet Grooming Brush", price: 350, image: "https://i5.walmartimages.com/asr/7dca2c27-d769-4e6c-9ebd-197c46fb47ad.1c0638cf94c8374c56644de1b7538053.jpeg", type: "product" },
      { name: "Dog Training Kit", price: 2000, image: "https://m.media-amazon.com/images/I/610vM+9lL0L._AC_SL1000_.jpg", type: "product" },
      { name: "Hamster Wheel", price: 500, image: "https://m.media-amazon.com/images/I/71VzxbR2ZOL._AC_.jpg", type: "product" },
      { name: "Fish Food Pellets", price: 300, image: "https://tse2.mm.bing.net/th/id/OIP.U9c2KA0qzQS3qr99gWvGmQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", type: "product" },
      { name: "Parrot Play Stand", price: 3200, image: "https://down-my.img.susercontent.com/file/da07f654b8cc53861dd7325907142cfe", type: "product" },
      { name: "Rabbit Chew Toys", price: 400, image: "https://ae01.alicdn.com/kf/Hac53d7ae1483413b84c26d1bfbb61bcej/Rabbit-Chew-Toys-Grass-Woven-Natural-Rabbit-Chew-Carrot-Rabbit-Chew-Sticks-Small-Animals-Grinding-Teeth.jpg_.webp", type: "product" },
      { name: "Reptile Heat Lamp", price: 1600, image: "https://m.media-amazon.com/images/I/71pq+B-60+L._AC_SL1500_.jpg", type: "product" },
      { name: "Pet Carrier Bag", price: 2800, image: "https://m.media-amazon.com/images/I/816eI64S8iL._AC_SL1500_.jpg", type: "product" },
      { name: "Dog Winter Jacket", price: 1100, image: "https://m.media-amazon.com/images/I/71M9o4rhxCL._AC_.jpg", type: "product" },
      { name: "Cat Scratch Post", price: 950, image: "https://i.etsystatic.com/26773218/c/2000/2000/0/29/il/e0563f/6098811903/il_800x800.6098811903_si6w.jpg", type: "product" },
      { name: "Bird Swing Ring", price: 250, image: "https://caitec.com/cdn/shop/products/732.jpg?v=1649845697", type: "product" },
      { name: "Turtle Food Sticks", price: 550, image: "https://down-ph.img.susercontent.com/file/e3f076f4c51b6f67c33331b32a4d6160", type: "product" },
      { name: "Dog Chew Bone", price: 150, image: "https://c8.alamy.com/comp/JACABC/dog-chew-bone-isolated-on-white-background-JACABC.jpg", type: "product" }
    ];

    await Product.insertMany(productsList);
    res.send("20 Products updated in Database!");
  } catch (err) {
    res.status(500).send("Error adding products.");
  }
});


app.post("/cart", async (req, res) => {
  try {
    const { name, price, image, email } = req.body;
    const existing = await Cart.findOne({ name, email });
    if (existing) {
      return res.json({ message: "Already in cart 🛒" });
    }
    const item = new Cart({ name, price, image, email });
    await item.save();
    res.json({ message: "Added to cart 🛒" });
  } catch (err) {
    res.status(500).json({ error: "Error adding to cart" });
  }
});

app.get("/cart", async (req, res) => {
  try {
    const { email } = req.query;
    const items = await Cart.find({ email });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Error fetching cart" });
  }
});

app.delete("/cart/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting item" });
  }
});

app.post("/register", async (req, res) => {
  try {
    let { name, email, password } = req.body;

    name = name.trim();
    email = email.trim();
    password = password.trim();

    if (!name || !email || !password) {
      return res.json({ message: "All fields are required!" });
    }

    // ✅ check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({ message: "User already exists ❌" });
    }

    // ✅ save ONLY if not exists
    await User.create({ name, email, password });

    return res.json({ message: "Registered successfully ✅" });

  } catch (error) {
    console.log(error);

    // ✅ handle duplicate key error (IMPORTANT)
    if (error.code === 11000) {
      return res.json({ message: "Email already exists ❌" });
    }

    res.status(500).json({ message: "Server error ❌" });
  }
});

app.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email.trim();
    password = password.trim();

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.json({ message: "Wrong password" });
    }

    res.json({
      message: "Login successful",
      email: user.email
    });

  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ message: "Error logging in" });
  }
});


app.post("/order", async (req, res) => {
  try {
    const { name, price, image, email } = req.body;
    const newOrder = new Order({ name, price, image, email });
    await newOrder.save();
    res.json({
      success:true,
      message:"✅ Order placed successfully!"
    });
  } catch (err) {
    res.status(500).json({
      success:false,
      message:"Failed to place order"
    });
  }
});

app.get("/orders", async (req, res) => {
  try {
    const userEmail = req.query.email;
    if (userEmail) {
      const orders = await Order.find({ email: userEmail });
      res.json(orders);
    } else {
      const orders = await Order.find();
      res.json(orders);
    }
  } catch (err) {
    res.status(500).json({ error: "Error fetching orders" });
  }
});


app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(200).json({ message: "Thank you! Your message has been sent." });
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

app.get("/all-messages", async (req, res) => {
  try {
    // Correct way to sort in Mongoose
    const messages = await Contact.find().sort({ date: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Error fetching messages" });
  }
});

app.post("/wishlist", async (req, res) => {
  try {
    const { name, price, image, email } = req.body;
    const existing = await Wishlist.findOne({ name, email });
    if (existing) {
      return res.json({ message: "Already in wishlist ❤️" });
    }
    const item = new Wishlist({ name, price, image, email });
    await item.save();
    res.json({ message: "Added to wishlist ❤️" });
  } catch (err) {
    res.status(500).json({ error: "Error adding to wishlist" });
  }
});

app.get("/wishlist", async (req, res) => {
  try {
    const { email } = req.query;
    const items = await Wishlist.find({ email });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Error fetching wishlist" });
  }
});

app.listen(7000, () => {
  console.log("Server is running on port 7000 🚀");
});