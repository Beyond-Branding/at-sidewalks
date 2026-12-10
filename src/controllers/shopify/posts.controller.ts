import {
  ShopifyBlogPost,
  shopifyClient,
  ShopifyPagination,
} from "@/lib/shopify-client";
import { gql } from "graphql-request";

export const getBlogPosts = async (
  params = {} as {
    first?: number;
    sortKey?: string;
    tags?: string[];
    after?: string;
  },
): Promise<{
  posts: ShopifyBlogPost[];
  pagination: ShopifyPagination | null;
}> => {
  const query = gql`
    query GetBlogs(
      $first: Int!
      $sortKey: ArticleSortKeys!
      $after: String
      $query: String
    ) {
      articles(
        first: $first
        sortKey: $sortKey
        reverse: true
        after: $after
        query: $query
      ) {
        nodes {
          id
          title
          handle
          tags
          blog {
            id
            handle
            title
          }
          image {
            id
            url
            altText
            height
            width
          }
          blog {
            id
            handle
            title
          }
          authorV2 {
            name
            bio
            email
          }
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
      }
    }
  `;

  try {
    const filters: string[] = [];

    if (params.tags?.length) {
      filters.push(...params.tags.map((tag) => `tag:${JSON.stringify(tag)}`));
    }

    const searchQuery = filters.length ? filters.join(" AND ") : null;

    const response = await shopifyClient.request<{
      articles: {
        nodes: ShopifyBlogPost[];
        pageInfo: ShopifyPagination;
      };
    }>(query, {
      first: params.first || 10,
      sortKey: params.sortKey || "PUBLISHED_AT",
      query: searchQuery,
      after: params.after,
    });

    if (!response.articles.nodes)
      return {
        posts: [],
        pagination: null,
      };

    return {
      posts: response.articles.nodes,
      pagination: {
        ...response.articles.pageInfo,
      },
    };
  } catch (error) {
    console.log(error);
    return {
      posts: [],
      pagination: null,
    };
  }
};

export const getBlogPostsForBlog = async (
  handle: string,
): Promise<{
  posts: ShopifyBlogPost[];
  pagination: ShopifyPagination | null;
}> => {
  const query = gql`
    query GetBlogArticles(
      $first: Int!
      $blogHandle: String!
      $sortKey: ArticleSortKeys!
      $query: String
    ) {
      blog(handle: $blogHandle) {
        id
        handle
        title
        articles(
          first: $first
          sortKey: $sortKey
          reverse: true
          query: $query
        ) {
          nodes {
            id
            title
            handle
            tags
            publishedAt
            image {
              id
              url
              altText
              height
              width
            }
            authorV2 {
              name
              bio
              email
            }
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyClient.request(query, {
      first: 100,
      blogHandle: handle, // e.g. "beauty"
      sortKey: "PUBLISHED_AT",
      query: null,
    });

    if (!response.blog.articles.nodes)
      return {
        posts: [],
        pagination: null,
      };

    return {
      posts: response.blog.articles.nodes,
      pagination: null,
    };
  } catch (error) {
    console.log(error);
    return {
      posts: [],
      pagination: null,
    };
  }
};
