import { Schema, model, models } from "mongoose";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
}

export interface ProductDetails {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
  brand?: string;
  stock?: number;
  discountPercentage?: number;
}

const ProductSchema = new Schema<ProductDetails>(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    thumbnail: { type: String, required: true },
    category: { type: String, required: true },
    rating: { type: Number, required: true },
    brand: { type: String },
    stock: { type: Number },
    discountPercentage: { type: Number },
  },
  {
    timestamps: true,
  }
);

export const ProductModel = models.Product || model<ProductDetails>("Product", ProductSchema);

export default ProductModel;
