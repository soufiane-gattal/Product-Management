import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

// GET all products
export const getProducts = async () => {
  try {
    const res = await axios.get(API_URL);
    console.log("GET /products response:", res.data);
    return res.data;
  } catch (error) {
    console.error("GET /products error:", error.response || error);
    throw error;
  }
};

// ADD a new product
export const addProduct = async (product) => {
  try {
    const res = await axios.post(API_URL, product, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("POST /products response:", res.data);
    return res.data;
  } catch (error) {
    console.error("POST /products error:", error.response || error);
    throw error;
  }
};

// UPDATE a product
export const updateProduct = async (id, product) => {
  try {
    const res = await axios.put(
      `${API_URL}/${id}`,
      product,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    console.log(`PUT /products/${id} response:`, res.data);
    return res.data;
  } catch (error) {
    console.error(`PUT /products/${id} error:`, error.response || error);
    throw error;
  }
};

// DELETE a product
export const deleteProduct = async (id) => {
  try {
    const res = await axios.delete(`${API_URL}/${id}`);
    console.log(`DELETE /products/${id} response:`, res.data);
    return res.data;
  } catch (error) {
    console.error(`DELETE /products/${id} error:`, error.response || error);
    throw error;
  }
};
