

// export default typeDefs;

import gql from "graphql-tag";

const typeDefs = gql`
  type Product {
    id: ID!
    productName: String!
    price: Float!
    quantity: Int!
    manufacture: String
    rating: Float
    description: String
    category: String
    inStock: Boolean!
    createdAt: String
    updatedAt: String
  }

  input ProductInput {
    productName: String!
    price: Float!
    quantity: Int!
    manufacture: String
    rating: Float
    description: String
    category: String
    inStock: Boolean
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
  }

  type Mutation {
    createProduct(input: ProductInput!): Product!
    updateProduct(id: ID!, input: ProductInput!): Product
    deleteProduct(id: ID!): Boolean!
  }
`;

export default typeDefs;
