import type { NextApiRequest, NextApiResponse } from "next";
import { getBlogs } from "@/controllers/shopify/blogs.controller";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    const after = req.query.after as string;
    const per_page = Number(req.query.per_page || 12);

    const posts = await getBlogs({
      first: per_page,
      after: after,
    });

    res.status(200).json(posts ?? []);
  } catch (error) {
    console.error("Posts API error:", error);
    res.status(500).json([]);
  }
}
