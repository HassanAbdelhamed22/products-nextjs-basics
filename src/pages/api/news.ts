import { NextApiRequest, NextApiResponse } from "next";
import connectDB from "@/lib/mongodb";
import NewsModel from "@/models/News";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { method } = req;

    await connectDB();

    if (method === "GET") {
      const news = await NewsModel.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        data: news,
      });
    }

    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  } catch (error) {
    console.error("API error in /api/news:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
