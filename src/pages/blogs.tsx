import Layout from "@/components/common/layout";
import { BlogCard } from "@/components/home/latest-blogs";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import { useState } from "react";
import { getBlogPosts } from "@/controllers/shopify/posts.controller";
import { ShopifyPagination } from "@/lib/shopify-client";

const PER_PAGE = 12;
const MAX_VISIBLE_PAGES = 7;

export const getStaticProps = (async () => {
  const initialBlogs = await getBlogPosts({
    first: PER_PAGE,
  });

  return {
    revalidate: 60,
    props: {
      initialBlogs: initialBlogs ?? [],
    },
  };
}) satisfies GetStaticProps<any>;

export default function BlogsPage({
  initialBlogs,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const [blogs, setBlogs] = useState(initialBlogs?.posts || []);
  const [pagination, setPagination] = useState<ShopifyPagination | null>(
    initialBlogs?.pagination,
  );
  const [loading, setLoading] = useState(false);

  const loadPage = async (after: string) => {
    try {
      setLoading(true);

      const res = await fetch(`/api/posts?after=${after}&per_page=${PER_PAGE}`);
      if (!res.ok) throw new Error("Failed to fetch blogs");

      const parsedResponse = await res.json();
      console.log(parsedResponse);

      setBlogs(parsedResponse.posts);
      setPagination(parsedResponse.pagination);

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Pagination error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <main className="mx-auto px-6 pt-12 min-h-screen container">
        <h2 className="mb-8 text-4xl italic">all blogs</h2>

        {/* Blog Grid */}
        <section className="gap-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} className="" />
          ))}
        </section>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-3 mt-14 mb-20">
          {/* Previous */}
          <button
            disabled={!pagination?.hasPreviousPage || loading}
            onClick={() => loadPage(pagination?.startCursor ?? "")}
            className="flex justify-center items-center disabled:opacity-10 disabled:opacity-40 border hover:border-[#e58dae] rounded-lg w-12 h-12 font-semibold hover:text-[#e58dae] text-lg"
          >
            ‹
          </button>

          {/* Next */}
          <button
            disabled={!pagination?.hasNextPage || loading}
            onClick={() => loadPage(pagination?.endCursor ?? "")}
            className="flex justify-center items-center disabled:opacity-40 border hover:border-[#e58dae] rounded-lg w-12 h-12 font-semibold hover:text-[#e58dae] text-lg"
          >
            ›
          </button>
        </div>

        {loading && (
          <p className="mt-4 text-sm text-center">Loading blogs...</p>
        )}
      </main>
    </Layout>
  );
}
