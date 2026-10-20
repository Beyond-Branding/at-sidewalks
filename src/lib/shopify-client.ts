import { GraphQLClient } from "graphql-request";

export interface ShopifyImage {
  id: string;
  url: string;
  altText: string;
  height: number;
  width: number;
}

interface ShopifyMetafield<T> {
  type: string;
  handle: string;
  reference: T;
}

export interface ShopifyBlog {
  id: string;
  title: string;
  handle: string;
  coverImage: ShopifyMetafield<{
    image: ShopifyImage;
  }>;
  description: {
    type: string;
    value: string;
  };
}

export interface ShopifyBlogPost {
  id: string;
  title: string;
  handle: string;
  tags: string[];
  blog: ShopifyBlog;
  image: ShopifyImage;
  authorV2: {
    name: string;
  };
  excerpt: string;
  publishedAt: string;
}

export interface ShopifyPagination {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
}

export const shopifyClient = new GraphQLClient(
  `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/graphql.json`,
  {
    headers: {
      "X-Shopify-Storefront-Access-Token":
        process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
    },
  },
);
