import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/product";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const { method } = req;

    const { id } = req.query;

    await connectDB();

    const session = await getServerSession(req, res, authOptions);

    if (method === "GET") {
      const product = await ProductModel.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: product,
      });
    }

    if (method === "PUT") {
      if (!session) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized. Please log in to edit products.",
        });
      }
      const product = await ProductModel.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: product,
      });
    }

    if (method === "DELETE") {
      if (!session) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized. Please log in to delete products.",
        });
      }
      const product = await ProductModel.findByIdAndDelete(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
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
