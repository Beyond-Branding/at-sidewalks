import Layout from "@/components/common/layout";
import { HeroCard } from "@/components/common/hero-card";
import { LastestBlogs } from "@/components/home/latest-blogs";
import { ShopReadAndDiscover } from "@/components/home/shop-and-discover";
import { MustReadStories } from "@/components/home/must-read-stories";

import { GetStaticProps, InferGetStaticPropsType } from "next";
import { getCommonData } from "@/controllers/common.controller";
import { getBlogPosts } from "@/controllers/shopify/posts.controller";

export const getStaticProps = (async () => {
  const latestBlogs = await getBlogPosts({
    first: 10,
  });

  const stickyBlogs = await getBlogPosts({
    first: 4,
    tags: ["featured"],
  });
  const mustReadStories = await getBlogPosts({
    first: 10,
    tags: ["must read"],
  });

  return {
    revalidate: 60,
    props: {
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
    <Layout>
      <div>
        <HeroCard />
        <LastestBlogs blogs={props.latestBlogs?.posts} />
        <ShopReadAndDiscover blogs={props.stickyBlogs?.posts} />
        <MustReadStories blogs={props.mustReadStories?.posts} />
      </div>
    </Layout>
  );
}
