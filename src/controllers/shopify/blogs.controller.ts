import { shopifyClient } from "@/lib/graphql-requests";
import { gql } from "graphql-request";

export const getBlogs = async (
  params = {} as {
    first?: number;
    sortKey?: string;
    tags?: string[];
    after?: string;
  },
) => {
  console.log(params);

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

    const response = await shopifyClient.request(query, {
      first: params.first || 10,
      sortKey: params.sortKey || "PUBLISHED_AT",
      query: searchQuery,
    });

    if (!response.articles.nodes) return [];

    return {
      blogs: response.articles.nodes,
      pagination: {
        ...response.articles.pageInfo,
      },
    };
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const searchBlogs = async (search: string) => {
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

    if (!response.search.nodes) return [];

    return {
      blogs: response.search.nodes,
      pagination: {
        ...response.search.pageInfo,
      },
    };
  } catch (error) {
    console.log(error);
    return [];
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

export const getBlogPostsForBlog = async (handle: string): Promise<any[]> => {
  const query = gql`
    query GetBlogArticles(
      $blogHandle: String!
      $first: Int!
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
      first: 10,
      sortKey: "PUBLISHED_AT",
      blogHandle: handle,
    });

    if (!response.blog.articles.nodes) return [];

    return response.blog.articles.nodes;
  } catch (error) {
    console.log(error);
    return [];
  }
};
