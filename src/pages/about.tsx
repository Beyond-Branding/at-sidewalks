import { AboutBanner } from "@/components/about/about-banner";
import { AboutContent } from "@/components/about/about-content";
import { Testimonials } from "@/components/about/testimonials";
import Layout from "@/components/common/layout";
import { getCommonData } from "@/controllers/common.controller";
import { getAuthor } from "@/controllers/shopify/metaobjects.controller";
import { GetStaticProps, InferGetStaticPropsType } from "next";

export const getStaticProps = (async (context) => {
  const { footer } = await getCommonData();

  /* Page specific data */
  const about = await getAuthor();

  return {
    revalidate: 60,
    props: {
      footer,
      about,
    },
  };
}) satisfies GetStaticProps<any>;

export default function AboutPage(
  props: InferGetStaticPropsType<typeof getStaticProps>,
) {
  return (
    <Layout>
      <div>
        <AboutBanner />
        <AboutContent content={props.about?.description?.value || ""} />
        <Testimonials />
      </div>
    </Layout>
  );
}
