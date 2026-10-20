import {
  ShopifyBlog,
  ShopifyBlogPost,
  shopifyClient,
  ShopifyPagination,
} from "@/lib/shopify-client";
import { gql } from "graphql-request";

export const searchBlogs = async (
  search: string,
): Promise<{
  posts: ShopifyBlogPost[];
  pagination: ShopifyPagination | null;
}> => {
  const query = gql`
    query SearchArticles($term: String!, $first: Int!, $after: String) {
      search(
        query: $term
        types: ARTICLE
        first: $first
        after: $after
        prefix: LAST
      ) {
        totalCount
        nodes {
          ... on Article {
            id
            title
            handle
            tags
            publishedAt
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
            authorV2 {
              name
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `;

  try {
    const response = await shopifyClient.request(query, {
      term: search,
      first: 10,
    });

    if (!response.search.nodes)
      return {
        posts: [],
        pagination: null,
      };

    return {
      posts: response.search.nodes,
      pagination: {
        ...response.search.pageInfo,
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

export const getBlogPost = async (handle: string) => {
  const query = gql`
    query GetBlog($handle: String!) {
      articles(first: 1, query: $handle) {
        nodes {
          id
          title
          handle
          tags
          contentHtml
          excerpt
          publishedAt
          blog {
            id
            handle
            title
          }
          image {
            url
            altText
          }
          authorV2 {
            name
            bio
            email
          }
        }
      }
    }
  `;

  const response = await shopifyClient.request(query, {
    handle,
  });

  if (!response.articles.nodes) return [];

  return response.articles.nodes[0];
};

export const getBlog = async (handle: string): Promise<ShopifyBlog | null> => {
  const query = gql`
    query GetBlog($query: String!) {
      blogs(first: 1, query: $query) {
        nodes {
          id
          title
          handle

          coverImage: metafield(namespace: "custom", key: "coverImage") {
            type
            value
            reference {
              ... on MediaImage {
                image {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }

          description: metafield(namespace: "custom", key: "description") {
            type
            value
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyClient.request(query, {
      query: `handle:${JSON.stringify(handle)}`,
    });

    return response.blogs.nodes[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};
