import Layout from "@/components/common/layout";
import { HeroCard } from "@/components/common/hero-card";
import { LastestBlogs } from "@/components/home/latest-blogs";
import { ShopReadAndDiscover } from "@/components/home/shop-and-discover";
import { MustReadStories } from "@/components/home/must-read-stories";

import { GetStaticProps, InferGetStaticPropsType } from "next";
import { getCommonData } from "@/controllers/common.controller";
import { getPosts, getStickyPosts } from "@/controllers/posts.controller";
import { getBlogs as getShopifyBlogs } from "@/controllers/shopify/blogs.controller";

export const getStaticProps = (async () => {
  const { footer } = await getCommonData();

  const latestBlogs = await getShopifyBlogs({
    first: 10,
  });
  const stickyBlogs = await getShopifyBlogs({
    first: 4,
    tags: ["featured"],
  });
  const mustReadStories = await getShopifyBlogs({
    first: 10,
    tags: ["must read"],
  });

  return {
    revalidate: 60,
    props: {
      footer,
      latestBlogs,
      stickyBlogs,
      mustReadStories,
    },
  };
}) satisfies GetStaticProps<any>;

export default function HomePage(
  props: InferGetStaticPropsType<typeof getStaticProps>,
) {
  return (
    <Layout footer={props.footer}>
      <div>
        <HeroCard />
        <LastestBlogs blogs={props.latestBlogs} />
        <ShopReadAndDiscover blogs={props.stickyBlogs} />
        <MustReadStories blogs={props.mustReadStories} />
      </div>
    </Layout>
  );
}
