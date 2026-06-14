import { Schema, model, models } from "mongoose";

export interface News {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

const NewsSchema = new Schema<News>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const NewsModel = models.News || model<News>("News", NewsSchema);

export default NewsModel;
