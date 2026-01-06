import Products from "../models/productModel.js";

export const getAllproducts = async () => {
  try {
    return await Products.findAll({ order: [["id", "ASC"]] });
  } catch (error) {
    console.log("error", error.message);
  }
};

export const getProductById = async (id) => {
  try {
    return await Products.findByPk(id);
  } catch (error) {
    console.log("error", error.message);
  }
};

export const createProduct = async (data) => {
  try {
    // console.log("data", data);
    return await Products.create(data);
  } catch (error) {
    console.log("error", error.message);
  }
};

export const updateProduct = async (id, data) => {
  try {
    // console.log("id", id,data);
    const [updateProduct] = await Products.update(data, { where: { id } });
    if (!updateProduct) return null;
    return await Products.findByPk(id);
  } catch (error) {
    console.log("error", error.message);
  }
};

export const deleteProduct = async (id) => {
  try {
    const deleted = await Products.destroy({ where: { id } });
    return deleted > 0;
  } catch (error) {
    console.log("error", error.message);
  }
};
