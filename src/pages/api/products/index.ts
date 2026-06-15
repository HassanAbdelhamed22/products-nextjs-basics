import { NextApiRequest, NextApiResponse } from "next";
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

    await connectDB();

    const session = await getServerSession(req, res, authOptions);

    if (method === "GET") {
      const products = await ProductModel.find();
      return res.status(200).json({
        success: true,
        data: products,
      });
    }

    if (method === "POST") {
      if (!session) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized. Please log in to add products.",
        });
      }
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
