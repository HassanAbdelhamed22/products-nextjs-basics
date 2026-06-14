import { NextApiRequest, NextApiResponse } from "next";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/product";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { method } = req;

    await connectDB();

    if (method === "GET") {
      const products = await ProductModel.find();
      return res.status(200).json({
        success: true,
        data: products,
      });
    }

    if (method === "POST") {
      const product = await ProductModel.create(req.body);
      return res.status(201).json({
        success: true,
        data: product,
      });
    }

    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
