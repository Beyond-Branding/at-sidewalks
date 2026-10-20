import BlogBanner from "@/components/blog/blog-banner";
import BlogContent from "@/components/blog/blog-content";
import { MoreStories } from "@/components/blog/more-stories";
import Layout from "@/components/common/layout";
import { getAuthor, getCommonData } from "@/controllers/common.controller";
import { getMedia } from "@/controllers/media.controller";
import {
  getBlogPost,
  getBlogPostsForBlog,
} from "@/controllers/shopify/blogs.controller";
import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import { getBlogs } from "@/controllers/shopify/blogs.controller";

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: [],
    fallback: "blocking",
  };
};

export const getStaticProps = (async (context) => {
  const { footer } = await getCommonData();

  /* Page specific data */
  try {
    const { blog: blogId } = context.params as { blog: string };

    const blog = await getBlogPost(blogId);
    const similarPosts = (await getBlogPostsForBlog(blog?.blog?.handle)).filter(
      (blog) => blog.handle !== blogId,
    );

    return {
      revalidate: 1,
      props: {
        footer,
        blog,
        similarPosts,
      },
    };
  } catch (e) {
    console.log(e);
    return {
      notFound: true,
    };
  }
}) satisfies GetStaticProps<any>;

export default function BlogPage(
  props: InferGetStaticPropsType<typeof getStaticProps>,
) {
  return (
    <>
      <Head>
        <title>{props.blog?.title?.rendered || ""}</title>
      </Head>
      <Layout footer={props.footer}>
        <div>
          <BlogBanner
            blog={props?.blog || ""}
            author={props?.blog?.authorV2 || ""}
            coverImage={props?.blog?.image?.url || ""}
          />
          <BlogContent content={props?.blog?.contentHtml || ""} />

          {props?.similarPosts?.length > 0 && (
            <MoreStories blogs={props.similarPosts} />
          )}
        </div>
      </Layout>
    </>
  );
}
