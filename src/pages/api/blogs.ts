import { getBlogs, searchBlogs } from "@/controllers/shopify/blogs.controller";
import { wp } from "@/lib/wp-client";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === "GET") {
    /* Return all blogs */
    const search = req.query.search as string;

    const blogs = await searchBlogs(search);

    console.log(JSON.stringify(blogs));

    res.status(200).json(blogs?.blogs ?? []);
  }

  /* Default sent error for invalid method */
  return res.status(405).json({ error: "Method not allowed" });
}
