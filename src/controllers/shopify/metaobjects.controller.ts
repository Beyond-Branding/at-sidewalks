import { shopifyClient } from "@/lib/shopify-client";
import { gql } from "graphql-request";

export const getAuthor = async () => {
  const query = gql`
    query GetAuthor {
      metaobjects(type: "about", first: 1) {
        nodes {
          id
          handle

          image: field(key: "authorImage") {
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

          description: field(key: "description") {
            value
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyClient.request(query);

    if (!response.metaobjects.nodes) return null;

    return response.metaobjects.nodes[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};
