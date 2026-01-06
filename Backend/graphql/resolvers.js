import {
  createProduct,
  deleteProduct,
  getAllproducts,
  getProductById,
  updateProduct,
} from "../controllers/productController.js";

const resolvers = {
  Query: {
    products: async () => await getAllproducts(),
    product: async (_, { id }) => await getProductById(id),
  },

  Mutation: {
    createProduct: async (_, { input }) => await createProduct(input),
    updateProduct: async (_, { id, input }) => await updateProduct(id, input),
    deleteProduct: async (_, { id }) => await deleteProduct(id),
  },
};

export default resolvers;
