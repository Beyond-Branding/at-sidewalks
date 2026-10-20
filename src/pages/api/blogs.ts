import { searchBlogs } from "@/controllers/shopify/blogs.controller";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "GET") {
    /* Return all blogs */
    const search = req.query.search as string;

    const blogs = await searchBlogs(search);
    res.status(200).json(blogs?.posts ?? []);
  }

  /* Default sent error for invalid method */
  return res.status(405).json({ error: "Method not allowed" });
}
