import { useRouter } from "next/router";
import { Button } from "@/components/common/button";
import { LastestBlogs } from "@/components/home/latest-blogs";
import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { getCommonData } from "@/controllers/common.controller";
import Layout from "@/components/common/layout";
import React, { useRef } from "react";
import { getBlog } from "@/controllers/shopify/blogs.controller";
import { getBlogPostsForBlog } from "@/controllers/shopify/posts.controller";

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps = (async (context) => {
  const { category: categoryHandle } = context.params as { category: string };
  const category = await getBlog(categoryHandle);

  if (!category) return { notFound: true };

  const blogs = await getBlogPostsForBlog(category?.handle);

  return {
    revalidate: 60,
    props: {
      category,
      blogs,
    },
  };
}) satisfies GetStaticProps<any>;

export default function CategoryPage(
  props: InferGetStaticPropsType<typeof getStaticProps>,
) {
  const router = useRouter();

  const blogsRef = useRef<HTMLDivElement | null>(null);

  const scrollToBlogs = (e?: React.MouseEvent<HTMLAnchorElement>) => {
    e?.preventDefault();
    blogsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "#blogs");
    }
  };

  if (router.isFallback) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-screen">
          Loading...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div>
        <section id="hero-section" className="-top-18 relative h-screen">
          <div className="z-10 absolute inset-0 flex justify-center items-center bg-transparent">
            <div className="bg-black/50 py-12 w-[60%] text-white text-center">
              <div className="space-y-4 mb-2">
                <h2
                  className="text-3xl"
                  suppressHydrationWarning
                  dangerouslySetInnerHTML={{
                    __html: props?.category?.title || "",
                  }}
                ></h2>
                <p
                  className="mx-auto max-w-[45ch]"
                  suppressHydrationWarning
                  dangerouslySetInnerHTML={{
                    __html: props?.category?.description?.value || "",
                  }}
                ></p>
              </div>

              <div className="space-y-4">
                <a
                  href="#blogs"
                  onClick={scrollToBlogs}
                  aria-label="Read more - scroll to blogs"
                >
                  <Button>Read More</Button>
                </a>
              </div>
            </div>
          </div>

          {props?.category?.coverImage?.reference?.image ? (
            <div className="absolute inset-0">
              <img
                className="w-full h-full object-cover"
                src={props?.category?.coverImage?.reference?.image?.url}
                alt={props?.category?.title || "Category hero"}
                height={2048}
                width={1365}
              />
            </div>
          ) : (
            <div className="absolute inset-0">
              <img
                className="w-full h-full object-cover"
                src={"https://res.cloudinary.com/daoju0r3c/image/upload/v1767705387/Beige_Yellow_Black_Retro_Photo_Collage_Organizer_Desktop_Wallpaper_1_-modified_hqbpbw.png"}
                alt="Fallback hero"
                height={2048}
                width={1365}
              />
            </div>
          )}
        </section>

        {props?.blogs?.posts?.length > 0 && (
          <div id="blogs" ref={blogsRef}>
            <LastestBlogs blogs={props.blogs?.posts} />
          </div>
        )}
      </div>
    </Layout>
  );
}
