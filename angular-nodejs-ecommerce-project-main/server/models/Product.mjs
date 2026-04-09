import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
    unique: true,
    trim: true,
    minlength: [3, "Product name must be at least 3 characters long"],
    maxlength: [100, "Product name cannot exceed 100 characters"],
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Product price must be 0 or greater"],
  },
  desc: {
    type: String,
    default: "No description provided",
    trim: true,
  },
  stock: {
    type: Number,
    required: [true, "Product stock is required"],
    min: [0, "Product stock must be 0 or greater"],
    validate: {
      validator: Number.isInteger,
      message: "{VALUE} is not an integer value",
    },
  },
  images: {
    type: [String],
  },
  brand: {
    type: String,
    required: [true, "Product brand is required"],
    trim: true,
  },
  category: {
    type: String,
    required: [true, "Product category is required"],
    trim: true,
  },
  size: {
    type: [String],
    validate: {
      validator: (v) => !v || (Array.isArray(v) && v.every((size) => ["S", "M", "L", "XL", "XXL"].includes(size))),
      message: "Invalid size(s) provided. Allowed values: S, M, L, XL, XXL",
    },
  },
  colors: {
    type: [String],
  },
  externalLink: {
    type: String,
    default: "",
    trim: true,
  },
});

ProductSchema.index({ category: 1 });
ProductSchema.index({ brand: 1 });
ProductSchema.index({ name: 1 });
ProductSchema.index({ price: 1 });

const Product = mongoose.model("Product", ProductSchema);
export default Product;
